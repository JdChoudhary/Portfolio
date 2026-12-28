import { CollapsibleList } from "@/components/collapsible-list";
import { getProjectPosts } from "@/features/blog/data/documents";
import type { Doc } from "@/features/blog/types/document";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";
import type { Project } from "@/features/portfolio/types/projects";

import { ProjectItem } from "./project-item";

const ID = "projects";

function toProject(doc: Doc): Project {
  return {
    id: doc.slug,
    title: doc.metadata.title,
    period: doc.metadata.period ?? { start: "" },
    link: doc.metadata.link ?? "",
    skills: doc.metadata.skills ?? [],
    description: doc.metadata.description,
    logo: doc.metadata.logo,
    isExpanded: doc.metadata.pinned,
    isNew: doc.metadata.new,
    locked: doc.metadata.locked,
  };
}

export function Projects() {
  const projects = getProjectPosts().map(toProject);

  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Projects</a>
          <PanelTitleSup>({projects.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="-mx-4 pb-2">
        <CollapsibleList
          items={projects}
          max={4}
          listClassName="space-y-1"
          renderItem={(item) => <ProjectItem project={item} />}
        />
      </div>
    </Panel>
  );
}
