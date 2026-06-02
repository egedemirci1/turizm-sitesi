export type Room = {
  slug: string;
  name: string;
  category: string;
  size: string;
  view: string;
  description: string;
  image: string;
  amenities: string[];
};

export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  icon: string;
};

export type Award = {
  name: string;
};
