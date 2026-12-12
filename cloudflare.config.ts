import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "990fd99a20b8c59655bf998d73eda3c8",
  worker: {
    name: "iloumo",
    compatibilityDate: "2026-12-12",
    domains: ["iloumo.com", "www.iloumo.com"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
