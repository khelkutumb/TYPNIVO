import siteRoutesJson from "../../site-routes.json";
import type { Language } from "../lib/content";

export type RouteInfo = {
  path: string;
  kind: string;
  title: string;
  description: string;
  heading: string;
  subheading: string;
  indexable?: boolean;
  language?: Language;
  mode?: "practice" | "exam";
  layoutName?: string;
};

export const routes = siteRoutesJson as RouteInfo[];
