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

async function toPng(svg: SVGSVGElement, viewBox: string): Promise<Blob> {
  const [, , w, h] = viewBox.split(' ').map(Number);
  const height = Math.round((WIDTH * h) / w);
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('width', String(WIDTH));
  clone.setAttribute('height', String(height));
  const source = new XMLSerializer().serializeToString(clone);

  // Some hosts block blob: in img-src, others block data:. Try both.
  const blobUrl = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = await load(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`).catch(() => load(blobUrl));
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = height;
    const c = canvas.getContext('2d')!;
    c.fillStyle = '#FFEAF4';
    c.fillRect(0, 0, WIDTH, height);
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
  const link = document.createElement('a');
  link.href = URL.createObjectURL(data);
  link.download = filename;
  link.click();
  // Freeing the file straight away can cancel the download on some phones.
  window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

export async function savePicture(svg: SVGSVGElement, viewBox: string, filename: string) {
  try {
    await offer(await toPng(svg, viewBox), filename);
    return 'saved';
  } catch (e) {
    // Saying no to the artifact page's prompt isn't an error worth reporting.
    return (e as { code?: string } | null)?.code === 'declined' ? 'cancelled' : 'failed';
  }
}
