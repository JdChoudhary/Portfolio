import { CollapsibleList } from "@/components/collapsible-list";
import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import { PanelTitleCopy } from "@/features/portfolio/components/panel-title-copy";
import { CERTIFICATIONS } from "@/features/portfolio/data/certifications";

import { CertificationItem } from "./certification-item";

const ID = "certs";

export function Certifications() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Certifications</a>
          <PanelTitleSup>({CERTIFICATIONS.length})</PanelTitleSup>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <div className="-mx-4 pb-2">
        <CollapsibleList
          items={CERTIFICATIONS}
          max={6}
          listClassName="space-y-1"
          renderItem={(item) => <CertificationItem certification={item} />}
        />
      </div>
    </Panel>
  );
}
