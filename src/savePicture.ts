import { grainOver } from './art/grain';

/** Set when the page is hosted as a claude.ai artifact; see `offer`. */
interface ArtifactHost {
  use(name: 'downloads'): Promise<{ save(file: { filename: string; data: Blob }): Promise<unknown> } | null>;
}

const host = (window as { claude?: Partial<ArtifactHost> }).claude;
// Asked for up front because the answer can take a moment to arrive.
const hostDownloads = host?.use?.('downloads').catch(() => null);

const WIDTH = 900;

function load(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Stack the drawings, back to front, into one picture framed by `viewBox`. */
async function toPng(layers: SVGSVGElement[], viewBox: string): Promise<Blob> {
  const [x, y, w, h] = viewBox.split(' ').map(Number);
  const height = Math.round((WIDTH * h) / w);
  const picture = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  picture.setAttribute('viewBox', viewBox);
  picture.setAttribute('width', String(WIDTH));
  picture.setAttribute('height', String(height));
  for (const layer of layers) picture.append(...layer.cloneNode(true).childNodes);
  const drawn = new XMLSerializer().serializeToString(picture);
  const source = drawn.replace(/<\/svg>$/, `${grainOver(x, y, w, h)}</svg>`);

  // Some hosts block blob: in img-src, others block data:. Try both.
  const blobUrl = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = await load(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`).catch(() => load(blobUrl));
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = height;
    const c = canvas.getContext('2d')!;
    c.drawImage(img, 0, 0, WIDTH, height);
    return await new Promise((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('empty picture')))),
    );
  } finally {
    URL.revokeObjectURL(blobUrl);
  }
}

/** Hand the file over. Artifact pages can't start downloads by themselves. */
async function offer(data: Blob, filename: string) {
  if (hostDownloads) {
    const downloads = await hostDownloads;
    if (!downloads) throw new Error('downloads unavailable');
    await downloads.save({ filename, data });
    return;
  }
  // iPhones and iPads (the only ones with `standalone`) put downloads in Files,
  // or nowhere from a home-screen app. Their share sheet has "Save Image".
  const file = new File([data], filename, { type: 'image/png' });
  if ('standalone' in navigator && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw e;
      // Not allowed right now: download it instead.
    }
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(data);
  link.download = filename;
  link.click();
  // Freeing the file straight away can cancel the download on some phones.
  window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

export async function savePicture(layers: SVGSVGElement[], viewBox: string, filename: string) {
  try {
    await offer(await toPng(layers, viewBox), filename);
    return 'saved';
  } catch (e) {
    // Changing her mind at the prompt isn't an error worth reporting.
    const { code, name } = (e ?? {}) as { code?: unknown; name?: string };
    return code === 'declined' || name === 'AbortError' ? 'cancelled' : 'failed';
  }
}
