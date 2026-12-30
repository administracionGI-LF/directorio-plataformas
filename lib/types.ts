export type Brand = "lungfung" | "golden" | "slotpalace" | "betara";
export type Role = "admin" | "viewer";

export interface Platform {
  id: string;
  name: string;
  brand: Brand;
  link: string;
  linkPassword: string;
  active: boolean;
  position: number;
}

export interface SessionPayload {
  username: string;
  role: Role;
}
