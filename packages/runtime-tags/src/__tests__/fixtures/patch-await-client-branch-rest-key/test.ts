import { wait } from "../../utils/resolve";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The awaited value taken apart by a branch the client toggles, a key read through its rest.
export const config = {
  patches: true,
  steps: () => [
    { user: Promise.resolve({ name: "Ann", title: "Dr", a: 1 }) },
    wait,
    { user: Promise.resolve({ name: "Bob", title: "Mx", b: 1 }) },
    wait,
    toggle,
    { user: Promise.resolve({ name: "Cy", title: "Prof", c: 1 }) },
    wait,
    toggle,
  ],
};
