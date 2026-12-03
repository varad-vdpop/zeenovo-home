// Records one animation to a GIF: a copy of the stage logo is posed frame by frame, drawn to a canvas, and encoded.
import { LogoView, type Clip } from "@/lib/logo-motion/engine";
import { encodeGif, type GifFrame } from "./gif";

const WIDTH = 800, HEIGHT = 300, LOGO_WIDTH = 600; // the logo's 143 x 45 box, scaled and centred with room around it
const FPS = 25; // 25 fps keeps every frame a whole number of hundredths of a second, which GIF delays need
const END_HOLD = 1500; // ms the finished logo holds before the GIF loops

function loadSvg(svg: SVGSVGElement): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Couldn't draw a frame.")); };
    img.src = url;
  });
}

export async function recordGif(source: SVGSVGElement, clip: Clip, background: string, onProgress: (share: number) => void): Promise<Blob> {
  const copy = source.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  copy.setAttribute("width", String(LOGO_WIDTH));
  copy.setAttribute("height", String(Math.round(LOGO_WIDTH * 45 / 143)));
  const view = new LogoView(copy);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH; canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  const logoHeight = LOGO_WIDTH * 45 / 143;

  const step = 1000 / FPS, frames: GifFrame[] = [];
  const times: number[] = [];
  for (let t = 0; t < clip.dur; t += step) times.push(t);
  times.push(clip.dur);
  for (let i = 0; i < times.length; i++) {
    const t = times[i];
    if (t >= clip.dur) view.rest(); else view.draw(clip.at(t));
    const img = await loadSvg(copy);
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.drawImage(img, (WIDTH - LOGO_WIDTH) / 2, (HEIGHT - logoHeight) / 2, LOGO_WIDTH, logoHeight);
    frames.push({ pixels: ctx.getImageData(0, 0, WIDTH, HEIGHT).data, delayMs: t >= clip.dur ? END_HOLD : step });
    onProgress((i + 1) / times.length * 0.8);
  }
  await new Promise((r) => setTimeout(r, 0)); // let the progress label paint before the encoder runs
  const bytes = encodeGif(frames, WIDTH, HEIGHT);
  onProgress(1);
  return new Blob([bytes.buffer as ArrayBuffer], { type: "image/gif" });
}
