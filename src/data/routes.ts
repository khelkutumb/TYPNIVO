import siteRoutes from "../../site-routes.json";
import type { RouteInfo } from "../types/site";
export const routes = siteRoutes as RouteInfo[];
export function getRoute(path: string): RouteInfo | undefined {
  const cleanPath = path.replace(/\\/+$/u, "") || "/";
  return routes.find((route) => route.path === cleanPath);
}
