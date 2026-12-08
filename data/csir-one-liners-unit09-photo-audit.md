# A1 real-image-first revision

Six source-verified photographs/micrographs are placed before original schematics when both appear on an entry. All 78 facts and ten original diagrams are unchanged. Individual credit/source/licence and unmodified status are displayed. No watermark on third-party media. The NASA Ames photograph is a later experiment, the coacervate micrograph a laboratory sample, the Lost City chimney a modern analogue, and the Dresser fossil does not identify cyanobacteria.

## Lossless media transfer

Branch-only transfer workflow [47997213443](https://github.com/Biosinse/biosinspublic/actions/runs/47997213443) validated all six full-resolution source files, uploaded them to content-addressed R2 keys, read back exact bytes from the bucket and verified identical bytes from the public BioSins media origin. The committed manifest retains source URLs, author/licence, full dimensions, byte counts, MIME types and SHA-256 digests. The six originals total 16,163,362 bytes; lazy loading avoids requesting every file at entry. No re-encoding or cropping. The temporary transfer workflow and script have been removed from the PR diff.

Targeted browser QA fetches and verifies exact public R2 bytes and checks browser decoding, natural dimensions, caption attribution and viewport bounds for each photograph at mobile and desktop sizes and both themes. No changes to A2; no deployment authorized before validation.
