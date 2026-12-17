import type { TestConfig } from "../../main.test";
import { flush, named, wait } from "../../utils/resolve";

function assertEmbedChannel(document: Document) {
  if (!(document.defaultView as any).M.embedded.e)
    throw new Error("Missing embed channel on first walk");
}

export const config: TestConfig = {
  embedded: true,
  skip_csr: true,
  steps: [{}, named(assertEmbedChannel), flush, wait],
};
