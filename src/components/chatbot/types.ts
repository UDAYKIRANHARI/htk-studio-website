export type AvatarState =
  | "idle"
  | "scrolling"
  | "typing"
  | "asking"
  | "answering";

export type ScrollDirection = "up" | "down" | "none";

export interface ChatAction {
  label: string;
  href: string;
  external?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  action?: ChatAction;
}
