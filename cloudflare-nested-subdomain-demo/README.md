# Cloudflare Nested Subdomain SSL Demo

Live demo worker deployed at [`https://demo.lab.achus.casa`](https://demo.lab.achus.casa) proving that nested subdomain SSL works on Cloudflare's free tier using Cloudflare for SaaS custom hostnames.

Companion to the blog post: [The $0 Trick for Nested Subdomain SSL on Cloudflare](https://theprism.fyi/blog/nested-subdomain-ssl-cloudflare)

## Deploy

```bash
npx wrangler deploy
```

## Verify

```bash
curl https://demo.lab.achus.casa
```
