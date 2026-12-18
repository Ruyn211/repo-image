# Clothing Cloud

Static clothing image CDN and checker for the FiveM `ox_inventory` clothing system.

## URL format

```text
https://YOUR-DOMAIN/clothing/{gender}/{type}/{gender}_{type}_{drawable}_{texture}.webp
```

Example:

```text
https://YOUR-DOMAIN/clothing/male/tshirt/male_tshirt_0_0.webp
```

The folder layout matches the current `ox_inventory` resolver and the local
`ox_inventory_clothing/clothing` capture output.

## GitHub Pages

1. Create a GitHub repository and push this folder.
2. In **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. If using a custom domain, put the domain in `CNAME` and create the DNS records shown by GitHub.
4. Update `setr inventory:imagepath` only for normal item images. Clothing images are built directly from the clothing CDN base in the NUI resolver.

## Local preview

Open `index.html` through a static server. The checker can test both the local
GitHub Pages path and the existing G4VN cloud path.
