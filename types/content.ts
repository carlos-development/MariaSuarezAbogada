export type IconName =
  | "briefcase"
  | "building"
  | "check-circle"
  | "clipboard-check"
  | "file-check"
  | "file-text"
  | "gavel"
  | "handshake"
  | "heart-handshake"
  | "landmark"
  | "messages-square"
  | "scale"
  | "shield-check"
  | "sparkles"
  | "users";

export type LinkItem = {
  label: string;
  href: string;
};

export type ContentCard = {
  title: string;
  description: string;
  icon: IconName;
  cta?: string;
};
