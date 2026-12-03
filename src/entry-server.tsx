import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell, AppRoutes } from "./App";
import { ROUTE_SEO_LIST, getRouteSeoMeta, isIndexable, SITE_URL } from "./lib/seo";

export { ROUTE_SEO_LIST, getRouteSeoMeta, isIndexable, SITE_URL };

export function render(url: string): string {
  return renderToString(
    <AppShell>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </AppShell>
  );
}
