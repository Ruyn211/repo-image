# Clothing Cloud

React + Vite clothing image CDN and searchable gallery for the FiveM `ox_inventory` clothing system. Images are loaded directly from `https://cloud.g4vn.com.vn`, not copied into this repository.

## URL format

```text
https://cloud.g4vn.com.vn/clothing/{gender}/{type}/{gender}_{type}_{drawable}_{texture}.webp
```

Example:

```text
https://cloud.g4vn.com.vn/clothing/male/tshirt/male_tshirt_0_0.webp
```

The page supports search, gender tabs, type, drawable (0-1000), and texture
(0-15) filters. It generates remote URLs on demand so the repository does not
need to contain thousands of image files.

## Development

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

GitHub Actions deploys the `dist/` output automatically on every push to `main`.

## GitHub Pages

1. Create a GitHub repository and push this folder.
2. In **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. If using a custom domain, put the domain in `CNAME` and create the DNS records shown by GitHub.
4. Update `setr inventory:imagepath` only for normal item images. Clothing images are built directly from the clothing CDN base in the NUI resolver.

## Local preview

Open `index.html` through a static server. The checker can test both the local
GitHub Pages path and the existing G4VN cloud path.
