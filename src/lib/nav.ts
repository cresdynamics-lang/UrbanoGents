export type NavLink = { label: string; href: string };

export type NavItem = {
  id: string;
  label: string;
  /** If set and no children → plain link (e.g. Sale) */
  href?: string;
  /** Dropdown links — item is a dropdown when present */
  children?: NavLink[];
};

type Category = { id: string; name: string; slug: string };

function catLink(categories: Category[], slug: string, label?: string): NavLink | null {
  const c = categories.find((x) => x.slug === slug);
  if (!c) return { label: label || slug, href: `/shop/${slug}` };
  return { label: label || c.name, href: `/shop/${c.slug}` };
}

/** Urbano Gents main nav — dropdowns for all except Sale */
export function buildMainNav(categories: Category[]): NavItem[] {
  const shirts = [
    catLink(categories, "linen-shirts", "Linen shirts"),
    catLink(categories, "polo-shirts", "Polo shirts"),
    catLink(categories, "formal-shirts", "Formal shirts"),
    catLink(categories, "cardigans", "Knit / cardigans"),
    { label: "All shirts & tops", href: "/shop/linen-shirts" },
  ].filter(Boolean) as NavLink[];

  const formal = [
    catLink(categories, "formal-shirts", "All formal shirts"),
    catLink(categories, "oxford-shirts", "Oxford shirts"),
    catLink(categories, "dress-shirts", "Dress shirts"),
    catLink(categories, "business-shirts", "Business shirts"),
  ].filter(Boolean) as NavLink[];

  const trousers = [
    catLink(categories, "linen-pants", "Linen trousers"),
    catLink(categories, "trousers", "Trousers"),
    { label: "All trousers", href: "/shop/linen-pants" },
  ].filter(Boolean) as NavLink[];

  // dedupe by href
  const uniq = (links: NavLink[]) => {
    const seen = new Set<string>();
    return links.filter((l) => {
      if (seen.has(l.href)) return false;
      seen.add(l.href);
      return true;
    });
  };

  return [
    {
      id: "shirts",
      label: "Shirts",
      children: uniq(shirts),
    },
    {
      id: "formal-shirts",
      label: "Formal shirts",
      children: uniq(formal),
    },
    {
      id: "trousers",
      label: "Trousers",
      children: uniq(trousers),
    },
    {
      id: "shorts",
      label: "Shorts",
      children: [
        catLink(categories, "shorts", "Shorts")!,
        { label: "Shop shorts", href: "/shop/shorts" },
      ],
    },
    {
      id: "suits",
      label: "Suits",
      children: [
        catLink(categories, "suits", "Suits")!,
        { label: "Shop suits", href: "/shop/suits" },
      ],
    },
    {
      id: "featured",
      label: "Featured collections",
      children: [
        { label: "New arrivals", href: "/new-arrivals" },
        { label: "Essentials", href: "/essentials" },
        { label: "Accessories", href: "/accessories" },
        { label: "Formal shirts", href: "/shop/formal-shirts" },
        { label: "Linen shirts", href: "/shop/linen-shirts" },
        { label: "Linen trousers", href: "/shop/linen-pants" },
      ],
    },
    {
      id: "sale",
      label: "Sale",
      href: "/sale",
      // plain link — not a dropdown
    },
  ];
}
