import type { TestConfig } from "../../main.test";

// A patch writes the `<style>` declarations of scopes it creates: from closures,
// a keyed row's selector, `<define>` params and an attribute tag's loop param.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [], items: [], selected: 1, show: false, colors: [], color: "red" },
    {
      rows: [1],
      items: [{ id: 1 }],
      selected: 1,
      show: true,
      colors: ["red"],
      color: "red",
    },
    {
      rows: [1],
      items: [{ id: 1 }],
      selected: 2,
      show: true,
      colors: ["blue"],
      color: "blue",
    },
  ],
};
