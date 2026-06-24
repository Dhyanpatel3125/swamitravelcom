// Resolves a filename like "dest-kerala.jpg" to its bundled Vite URL.
// Lets the DB store short filenames while keeping image bundling.
const imageMap = import.meta.glob("/src/assets/*.{jpg,jpeg,png,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export function resolveImage(filename: string | null | undefined): string {
  if (!filename) return "";
  if (/^(https?:|\/|data:)/.test(filename)) return filename;
  return imageMap[`/src/assets/${filename}`] ?? filename;
}
