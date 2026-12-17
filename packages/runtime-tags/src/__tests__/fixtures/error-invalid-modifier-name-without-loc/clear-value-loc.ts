import type * as t from "@marko/compiler/types";

// Leaves a refined attribute's value without a source location, as a node a
// migrator or transform builds is.
export default {
  MarkoAttribute({ node }) {
    if (node.modifier) node.value.loc = null;
  },
} satisfies t.Visitor;
