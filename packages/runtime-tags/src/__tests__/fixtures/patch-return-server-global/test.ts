import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      sale: false,
      stock: 2,
      $global: { store: { locale: "en", name: "Shop" } },
    },
    {
      sale: true,
      stock: 5,
      $global: { store: { locale: "fr", name: "Boutique" } },
    },
    {
      sale: false,
      stock: 8,
      $global: { store: { locale: "en", name: "Shop" } },
    },
  ],
};
