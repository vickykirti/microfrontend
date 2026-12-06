import { createApp } from "vue";
import App from "./App.vue";

export function mount(element: HTMLElement) {
  const app = createApp(App);
  app.mount(element);
  return { unmount: () => app.unmount() };
}
