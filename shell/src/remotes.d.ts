declare module "products/Component" {
  import type { ComponentType } from "react";
  const Component: ComponentType;
  export default Component;
}
declare module "cart/Component" {
  import type { ComponentType } from "react";
  const Component: ComponentType;
  export default Component;
}
declare module "profile/Component" {
  import type { ComponentType } from "react";
  const Component: ComponentType;
  export default Component;
}
declare module "dashboard/mount" {
  export function mount(el: HTMLElement): { unmount: () => void };
}
declare module "reports/mount" {
  export function mount(el: HTMLElement): { unmount: () => void };
}
