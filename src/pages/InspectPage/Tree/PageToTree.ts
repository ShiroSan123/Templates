import { Page } from "@/data/pages";
import { TreeNodeData } from "./TreeNode";

export function pageToTree(pages: Page[]): TreeNodeData[] {
  return pages.map(page => ({
    id: page.path,
    name: page.name,
    components: page.components.map(component => component.name),
    children: page.subPages ? pageToTree(page.subPages) : [],
    subComponents: page.subComponents
			? Object.keys(page.subComponents).map(name => ({
					id: `${page.path}-${name}`,
					name,
					components: page.subComponents?.[name]?.map(comp => comp.name || comp.displayName || 'Unknown') ?? [],
					children: [],
				}))
			: [], // Устанавливаем subComponents как undefined, если он отсутствует
  }));
}