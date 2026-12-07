import { enableCatchContent } from "./control-flow";

// Injected for a `<try>` with an `@catch`: without it `renderCatch` finds none and rethrows.
enableCatchContent();
