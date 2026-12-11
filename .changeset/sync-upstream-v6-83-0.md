---
"@tryghost/kg-card-factory": patch
"@tryghost/kg-clean-basic-html": patch
"@tryghost/kg-converters": patch
"@tryghost/kg-unsplash-selector": patch
"@tryghost/kg-utils": patch
"@tryghost/metafield-types": patch
"@tryghost/kg-markdown-html-renderer": patch
"@tryghost/adapter-base-cache": patch
"@tryghost/adapter-base-sso": patch
"ghost-storage-base": patch
"@tryghost/kg-default-cards": patch
"@tryghost/kg-default-nodes": patch
"@tryghost/kg-default-transforms": patch
"@tryghost/kg-html-to-lexical": patch
"@tryghost/kg-lexical-html-renderer": patch
"@tryghost/koenig-lexical": patch
---

Synced the madewithlove fork with upstream Ghost v6.83.0.

Upstream's v6.83.0 release touched the Koenig editor packages, the cache, SSO and
storage adapter base classes and the metafield types, and consumed the change intents
that described those edits when it cut the release. The fork's pull request checks
compare against our own main branch, which has not seen that release yet, so they
still need an intent covering each package. This one records that the changes came in
through the upstream sync rather than from work done in the fork, so the fork's
changelog points readers at the upstream release notes for the details.
