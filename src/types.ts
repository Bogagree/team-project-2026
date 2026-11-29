export type SectionId = "about" | "catalog" | "cart";

export type TeamMember = {
  name: string;
  github: string;
  contribution: string;
};

export type Section = {
  id: SectionId;
  title: string;
};
