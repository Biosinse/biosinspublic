# High-quality artwork delivery pilot

Production builds now generate content-addressed, quality-gated WebP derivatives for approved homepage and category artwork. The hero also gets responsive sizes and AVIF if every corresponding size is smaller and passes the quality gate. The original files and R2 master URLs are retained. Scientific figures and enlarge/download links are deliberately outside the pilot.

The full-resolution quality gate compares decoded pixels at the same dimensions (minimum 40 dB worst-case composite PSNR on black and white, exact alpha, at least 15% smaller). This is an objective proxy, not a claim of pixel-identical RGB or proof of perceptual equivalence. Failed candidates keep their original URL. The two large homepage originals must pass before release. Public R2 originals are used only after verifying their content-addressed SHA-256; unavailable originals are skipped.

Run npm run build, npm install --no-package-lock, then npm run optimize:images. The report is generated in dist/media-optimized/report.json. GitHub Pages runs existing tests against source assets before producing delivery copies; the separate browser workflow checks the optimized build. No original binary is replaced or deleted. No Cloudflare configuration changes are included. Live cache headers and real-world cold-load timing must be measured after deployment.
