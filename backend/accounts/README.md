# BioSins account backend — private pilot only

The existing Worker is online. This source is a staged, not-yet-deployed account pilot. The public site remains unrestricted. No frontend may contain AUTH_TEST_TOKEN. All authentication and learning endpoints require a private 64-hex-character random test token and an allowed Origin. Public registration is hard-disabled, even if the token is configured. Use synthetic accounts only.

Deployment: configure a compatible Worker runtime (nodejs_compat for older compatibility dates), preserve existing DB binding and custom domain, and paste worker.mjs in dashboard or deploy with scoped credentials. Set AUTH_TEST_TOKEN as a Cloudflare secret generated locally, never in GitHub source or chat. Test POST /v1/test/crypto with Origin https://www.biosins.com, X-BioSins-Test secret; requires adequate CPU/memory budget. The code uses scrypt N=32768,r=8,p=3 (OWASP alternate memory/cost configuration), not a reduced hash to fit free tier. Live runtime compatibility and CPU must be verified.

Before production: independent security review, Turnstile and abuse controls for public registration/login/recovery, production rate limiting without raw IP storage, retention/cleanup, real browser cookie/CORS tests, account deletion and backup retention policy, full pagination/export, exam history write path, sync conflict handling and resource catalog validation, account UI integration, and explicit release gate. Do not treat Node sqlite tests as deployed D1 validation. No manual recovery based only on progress. Keep no personal identity fields. Passwords, recovery keys and sessions are not stored in plaintext. Infrastructure may process connection metadata.

Run node --test tests/accounts-pilot.test.mjs (Node 22).

## Free-tier runtime probes (1.1.1-pilot)
Private POST /v1/test/scrypt-async and /v1/test/pbkdf2-async use synthetic input and fixed independently calculated test vectors, one full-strength derivation per request. Existing auth endpoints are unchanged and public registration remains disabled. Repeated successful probes do not by themselves establish reliable free-tier registration under load. No parameter reductions or use of client-provided hashes as passwords. If both probes fail, consider passkeys rather than weakening KDFs.

### Native Web Crypto probe (1.1.2-pilot)
Private POST /v1/test/webcrypto checks the same 600,000-iteration SHA-256 PBKDF2 vector via crypto.subtle. The probe has its own 8/minute private D1 limit and reports only a bounded diagnostic stage (never raw exception messages or credentials). A platform CPU termination can still return a Cloudflare HTML error. No production authentication changes. If full-strength hashing fails, do not reduce iterations to fit a platform cap; evaluate passkeys instead.
