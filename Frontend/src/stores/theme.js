import { ref } from "vue";

export const dark = ref(true);

export function toggleTheme() {
  dark.value = !dark.value;
  document.body.className = dark.value ? "dark" : "light";
}
