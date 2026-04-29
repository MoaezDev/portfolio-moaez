/**
 * Resolves the user's profile image at build time.
 *
 * Drop any of `profile.jpg`, `profile.jpeg`, `profile.png`, `profile.webp`, or
 * `profile.svg` into this folder — the first match (in that priority order)
 * is exported. JPG/PNG always wins over the placeholder SVG so swapping in a
 * real photo just works without a code change.
 */
const files = import.meta.glob<{ default: string }>(
  './profile.{jpg,jpeg,png,webp,svg}',
  { eager: true },
);

const PRIORITY = ['jpg', 'jpeg', 'png', 'webp', 'svg'] as const;

const pickPath = (): string | null => {
  const keys = Object.keys(files);
  if (keys.length === 0) return null;

  const sorted = keys.slice().sort((a, b) => {
    const extA = a.split('.').pop()?.toLowerCase() ?? '';
    const extB = b.split('.').pop()?.toLowerCase() ?? '';
    const idxA = PRIORITY.indexOf(extA as (typeof PRIORITY)[number]);
    const idxB = PRIORITY.indexOf(extB as (typeof PRIORITY)[number]);
    return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
  });

  return sorted[0] ?? null;
};

const chosen = pickPath();

if (!chosen) {
  throw new Error(
    'No profile image found. Save your photo as src/assets/profile.jpg (or .png / .webp / .svg).',
  );
}

const profileImg: string = files[chosen].default;
export default profileImg;
