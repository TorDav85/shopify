---
name: search-console-mcp
description: User wants Google Search Console work done through the Search Console MCP server at https://searchconsole.googleapis.com/mcp
metadata:
  node_type: memory
  type: reference
  originSessionId: 20957f77-c9c2-4f2a-acc9-064a29f3df45
  modified: 2026-12-22T21:33:22.325Z
---

For Google Search Console tasks (verification, sitemaps, indexing, performance data) use the MCP server `https://searchconsole.googleapis.com/mcp` instead of asking the user to do it by hand.

**Why:** the user asked for it on 2026-12-22, after doing the OVELA verification by hand. At that point the server was not configured in T3 Code. The site was verified with a meta tag in `snippets/meta-tags.liquid`, and the sitemap was submitted.

**How to apply:** it is configured in T3 as MCP server `google-search-console` since 2026-12-22. It uses the user's Desktop OAuth client in Google Cloud project aerial-antonym-457608-c5; the secret is stored by T3. The tools load in a new session after the user signs in with Google. If they are missing, check `t3_mcp_servers_read` before reconfiguring. Related: [[ovela-boutique-shopify]].
