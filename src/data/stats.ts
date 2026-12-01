import { projects } from './projects';
import { techList, type TechId } from './stack';
import { communityTools, standaloneTools } from './tools';

export interface PortfolioStats {
  projectsCount: number;
  freelanceCount: number;
  techCount: number;
  publicReposCount: number;
}

export function getPortfolioStats(): PortfolioStats {
  const repoUrls = new Set<string>();
  for (const project of projects) {
    if (project.links.repo) repoUrls.add(project.links.repo);
  }
  for (const tool of communityTools) {
    if (tool.links.repo) repoUrls.add(tool.links.repo);
  }

  return {
    projectsCount: projects.length,
    freelanceCount: projects.filter((p) => p.client).length,
    techCount: techList.length,
    publicReposCount: repoUrls.size,
  };
}

export function getTechUsageMap(): Map<TechId, number> {
  const usage = new Map<TechId, number>();
  for (const project of projects) {
    for (const id of project.stack) {
      usage.set(id, (usage.get(id) ?? 0) + 1);
    }
  }
  for (const tool of standaloneTools) {
    for (const id of tool.stack) {
      usage.set(id, (usage.get(id) ?? 0) + 1);
    }
  }
  return usage;
}
