import { ArrowUpRightIcon } from "lucide-react";

import {
  Panel,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
} from "@/features/portfolio/components/panel";
import {
  devices,
  software,
  webExtensions,
} from "../data/gear";

const ICON_CHIP_CLASS =
  "flex size-6 shrink-0 items-center justify-center rounded-md border border-muted-foreground/15 ring-1 ring-line ring-offset-1 ring-offset-background select-none bg-muted text-muted-foreground [&_svg]:size-4";

const ROW_CLASS =
  "relative flex items-center gap-4 rounded-xl p-4 transition-colors duration-200 ease-out hover:bg-accent-muted";

export function Gear() {
  return (
    <div className="space-y-16">
      <Panel id="gear-devices">
        <PanelHeader>
          <PanelTitle>
            Devices
            <PanelTitleSup>({devices.length})</PanelTitleSup>
          </PanelTitle>
        </PanelHeader>

        <div className="-mx-4 space-y-1 pb-2">
          {devices.map((device) => (
            <div key={device.name} className={ROW_CLASS}>
              <div className={ICON_CHIP_CLASS} aria-hidden>
                {device.icon}
              </div>

              <h3 className="min-w-0 flex-1 leading-snug font-medium text-balance">
                {device.name}
              </h3>
            </div>
          ))}
        </div>
      </Panel>

      <Panel id="gear-web-extensions">
        <PanelHeader>
          <PanelTitle>
            Web Extensions
            <PanelTitleSup>({webExtensions.length})</PanelTitleSup>
          </PanelTitle>
        </PanelHeader>

        <div className="-mx-4 space-y-1 pb-2">
          {webExtensions.map((extension, index) => (
            <LinkRow
              key={extension.name}
              item={extension}
              index={index}
            />
          ))}
        </div>
      </Panel>

      <Panel id="gear-software">
        <PanelHeader>
          <PanelTitle>
            Software
            <PanelTitleSup>({software.length})</PanelTitleSup>
          </PanelTitle>
        </PanelHeader>

        <div className="-mx-4 space-y-1 pb-2">
          {software.map((app, index) => (
            <LinkRow key={app.name} item={app} index={index} />
          ))}
        </div>
      </Panel>
    </div>
  );
}

function LinkRow({
  item,
  index,
}: {
  item: { name: string; href: string };
  index: number;
}) {
  return (
    <div className={ROW_CLASS}>
      <div
        className={`${ICON_CHIP_CLASS} font-mono text-xs`}
        aria-hidden
      >
        {(index + 1).toString().padStart(2, "0")}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-medium text-balance">
          <a href={item.href} target="_blank" rel="noopener noreferrer">
            <span className="absolute inset-0" aria-hidden />
            {item.name}
          </a>
        </h3>
      </div>

      <ArrowUpRightIcon
        className="size-4 shrink-0 text-muted-foreground"
        aria-hidden
      />
    </div>
  );
}
