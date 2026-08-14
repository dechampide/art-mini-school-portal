# Security policy

## Supported version

Security fixes are applied to the current `main` branch.

## Reporting

Please use GitHub's private vulnerability reporting when it is available. Do not include credentials, private media, student information, or personal data in a public issue.

## Local-first defaults

- The OSS preview does not contact a media host unless `NEXT_PUBLIC_ART_MINI_MEDIA_BASE_URL` is explicitly configured.
- Environment files, deployment bindings, videos, audio, thumbnails, build outputs, and logs are ignored.
- The repository contains no analytics or advertising integration.
- GitHub Actions runs build, rendering, public-release, and dependency-audit checks.
