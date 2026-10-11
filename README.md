# Hive13.org Web
aka "extweb"

A fresh, yet familiar, design for Hive13.org using Bootstrap and driven by the Eleventy static site generator rather than Ghost. This is a work in progress. If you're interested in contributing, flag down a member of the technology committee at a Tuesday meeting.

## Get Started

1. Clone this repository.
2. Run `npm install` in the repository root.
3. To start a dev server: `npx @11ty/eleventy --serve`
4. To build the site: `npx @11ty/eleventy`

## How-To

### Calculate SRI hash for `<link>` and `<script>` tags

Run the following command, replacing [file] with the path to the file:

```
echo "sha384-$(openssl dgst -sha384 -binary [file] | openssl base64 -A)"
```

Use the resulting output as the value for the `integrity` attribute on the `<link>` or `<script>` tag.