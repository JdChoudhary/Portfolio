import {
  HeadphonesIcon,
  KeyboardIcon,
  LaptopIcon,
  MonitorIcon,
  MouseIcon,
  SmartphoneIcon,
} from "lucide-react";

export const devices = [
  {
    name: 'HP Victus" 15 16GB 512GB',
    icon: <LaptopIcon className="size-4" />,
  },
  {
    name: "LG Ultragear 27GN650 (27 inch, 68.5 cm)",
    icon: <MonitorIcon className="size-4" />,
  },
  // {
  //   name: "Magic Keyboard",
  //   icon: <KeyboardIcon className="size-4" />,
  // },
  // {
  //   name: "Logitech MX Master 3S Mouse",
  //   icon: <MouseIcon className="size-4" />,
  // },
  // {
  //   name: "Crossbeats Roar 2.0 (Special Edition)",
  //   icon: <HeadphonesIcon className="size-4" />,
  // },
  // {
  //   name: "Samsung S23 (256 GB)",
  //   icon: <SmartphoneIcon className="size-4" />,
  // },
];

export const webExtensions = [
  { name: "Unhook", href: "https://unhook.app/" },
  { name: "uBlock Origin", href: "https://ublockorigin.com/" },
  {
    name: "React Developer Tools",
    href: "https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi?hl=en",
  },
  { name: "daily.dev", href: "https://daily.dev/" },
  { name: "Grammarly", href: "https://www.grammarly.com/" },
  { name: "Wappalyzer", href: "https://www.wappalyzer.com/" },
  {
    name: "ColorZilla",
    href: "https://chromewebstore.google.com/detail/colorzilla/bhlhnicpbhignbdhedgjhgdocnmhomnp?hl=en",
  },
];

export const software = [
  { name: "Dia", href: "https://www.diabrowser.com/" },
  { name: "Notion", href: "https://www.notion.so/desktop" },
  { name: "TickTick", href: "https://ticktick.com/download" },
  { name: "OBS Studio", href: "https://obsproject.com/" },
  { name: "VLC", href: "https://www.videolan.org/vlc/" },
  { name: "Ghostty", href: "https://ghostty.org/" },
];
