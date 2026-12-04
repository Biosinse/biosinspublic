# R2-first media storage

Bucket: biosins-media. The migration workflow preserves source files and uploads immutable, content-addressed objects under media/v1/<SHA-256>/<original path>. It validates byte equality and content type for each object; when the repository variable R2_PUBLIC_ORIGIN is configured, it also verifies anonymous HTTPS delivery of every object. The private S3 API endpoint is never a website URL.

## Existing media
Run the BioSins lossless R2 migration workflow on main. Download its verified manifest artifact. Do not remove source images or switch website links until public delivery is confirmed for every referenced image, the site's CSP is updated as needed, build and browser regression tests pass and production is verified. Keep the favicon and lightweight UI illustration local. Do not rewrite Git history.

## New media
Use the script locally with R2 credentials in environment variables and an actual public origin. New local artwork can be uploaded without adding its binary to Git:
    python -m pip install 'boto3>=1.36,<2'
    python scripts/r2-migrate.py --path assets/new-image.webp --manifest new-media.json
Use the verified URL in the generated manifest in website code, commit only metadata and code, and retain the original outside Git. Never commit credentials or use the private endpoint as a public URL. Until the public origin is set, do not claim public delivery or remove local fallback files.

The repository variable R2_PUBLIC_ORIGIN must contain the actual configured HTTPS origin (custom domain preferred), with no path. Do not guess it.
