import type { ReactNode } from "react";
import type { Page } from "@/components/blocks/types";
import HomeTemplate from "@/components/home/HomeTemplate";
import ProvinceTemplate from "@/components/provinces/ProvinceTemplate";
import { StandardPage, type TemplatePage } from "./Blocks";

export const templates: Record<Page["template"], (props: { page: TemplatePage }) => ReactNode> = {
  default: StandardPage,
  home: HomeTemplate,
  province: ProvinceTemplate,
};
