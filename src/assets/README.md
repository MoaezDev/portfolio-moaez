# Assets

A placeholder `profile.svg` ships with the project so the app builds out of the box. Replace it with your real portrait:

1. Save your photo as `profile.jpg` in this folder.
2. Update the import in `src/components/sections/Hero.tsx`:
   ```ts
   import profileImg from '@assets/profile.jpg';
   ```
3. Optionally delete `profile.svg`.

Recommended size: **800×1000 px** or larger, JPEG or WebP, < 300 KB after compression.

Also drop your CV PDF in the `public/` folder as `Moaez_Ahmad_cv.pdf` so the "Download CV" button works.
