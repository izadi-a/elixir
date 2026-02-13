import { HeaderItem } from "@/types/menu";

export const headerData = (t: any): HeaderItem[] => [
  { label: t("home"), href: "/" },
  {
    label: t("disease"),
    href: "#",
    submenu: [
      { label: t("diseases.respiratory"), href: "/cause" },
      { label: t("diseases.musculoskeletal"), href: "/cause/cause-1" },
      { label: t("diseases.immune"), href: "/cause/cause-1" },
    ],
  },
  {
    label: t("join"),
    href: "#",
    submenu: [
      { label: t("joins.patient"), href: "/events" },
      { label: t("joins.volunteer"), href: "/events/event-1" },
      { label: t("joins.pharmecy"), href: "/events/event-1" },
      { label: t("joins.company"), href: "/events/event-1" },
    ],
  },
  {
    label: t("about"),
    href: "#",
    submenu: [
      { label: t("abouts.story"), href: "/blog" },
      { label: t("abouts.prospect"), href: "/blog/blog_1" },
      { label: t("abouts.our-work"), href: "/our-work" },
      { label: t("abouts.members"), href: "/members" },
      { label: t("abouts.permission"), href: "/permission" },
    ],
  },
  { label: t("contact"), href: "/contact" },
  { label: t("market"), href: "/market" },
  { label: t("finance"), href: "/documentation#version" },
];
