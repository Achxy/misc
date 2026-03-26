export default {
  async fetch(request) {
    const url = new URL(request.url);

    return new Response(JSON.stringify({
      message: "Hello from a nested subdomain on Cloudflare",
      hostname: url.hostname,
      depth: url.hostname.split(".").length + " levels deep",
      technique: "Cloudflare for SaaS custom hostnames (free tier, 100 hostnames included)",
      note: "This proves nested subdomain SSL works without Advanced Certificate Manager ($10/mo). Full WAF, CDN, and DDoS protection is active.",
      verification: {
        cf_ray: request.headers.get("cf-ray") || "not proxied",
        cf_connecting_ip: request.headers.get("cf-connecting-ip") || "direct",
        tls_version: request.cf?.tlsVersion || "unknown",
      },
      blog_post: "https://theprism.fyi/blog/nested-subdomain-ssl-cloudflare",
      timestamp: new Date().toISOString(),
    }, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-cache",
      }
    });
  }
};
