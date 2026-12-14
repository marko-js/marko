import * as assert from "assert/strict";

import {
  stringifyClassEntry,
  stringifyStyleEntry,
  toDelimitedString,
} from "../common/helpers";

const emptyValues = [undefined, null, false, ""];

const classValue = (val: unknown) =>
  toDelimitedString(val, " ", stringifyClassEntry);
const styleValue = (val: unknown) =>
  toDelimitedString(val, ";", stringifyStyleEntry);

describe("runtime-tags/common/helpers", () => {
  describe("classValue", () => {
    it("should return empty string for empty values", () => {
      for (const value of emptyValues) {
        assert.equal(classValue(value), "");
        assert.equal(classValue([value]), "");
        assert.equal(classValue({ value }), "");
      }
    });

    it("should return the class name for non-empty values", () => {
      assert.equal(classValue("foo"), "foo");
      assert.equal(classValue(["foo"]), "foo");
      assert.equal(classValue({ foo: true }), "foo");
    });

    it("should return multiple class names for non-empty values", () => {
      assert.equal(classValue(["foo", "bar"]), "foo bar");
      assert.equal(classValue({ foo: true, bar: true }), "foo bar");
    });

    it("should return multiple class names and ignore empty values", () => {
      for (const value of emptyValues) {
        assert.equal(classValue(["foo", value, "bar"]), "foo bar");
        assert.equal(
          classValue(["foo", value, { bar: true, baz: value }]),
          "foo bar",
        );
        assert.equal(
          classValue({ foo: true, bar: true, baz: value }),
          "foo bar",
        );
      }
    });
  });

  describe("styleValue", () => {
    it("should return empty string for empty values", () => {
      for (const value of emptyValues) {
        assert.equal(styleValue(value), "");
        assert.equal(styleValue([value]), "");
        assert.equal(styleValue({ value }), "");
      }
    });

    it("should return the style for non-empty values", () => {
      assert.equal(styleValue("color:red"), "color:red");
      assert.equal(styleValue(["color:red"]), "color:red");
      assert.equal(styleValue({ color: "red" }), "color:red");
      assert.equal(styleValue([{ color: "red" }]), "color:red");
    });

    it("should return multiple styles for non-empty values", () => {
      assert.equal(
        styleValue(["color:red", "background:blue"]),
        "color:red;background:blue",
      );
      assert.equal(
        styleValue({ color: "red", background: "blue" }),
        "color:red;background:blue",
      );
    });

    it("should return multiple styles and ignore empty values", () => {
      for (const value of emptyValues) {
        assert.equal(
          styleValue(["color:red", value, "background:blue"]),
          "color:red;background:blue",
        );
        assert.equal(
          styleValue({ color: "red", background: "blue", border: value }),
          "color:red;background:blue",
        );
        assert.equal(
          styleValue([{ color: "red", border: value }, { background: "blue" }]),
          "color:red;background:blue",
        );
      }
    });

    it("escapes `;`/`\\` in object names and values to block declaration injection", () => {
      // A raw `;` in a value would inject another declaration on SSR; escaped, the
      // browser drops the (now invalid) value like CSR's `setProperty` does.
      assert.equal(
        styleValue({ color: "red;background:url(//evil)" }),
        "color:red\\3B background:url(//evil)",
      );
      // `\` is escaped so an attacker can't forge their own `\3B` escape.
      assert.equal(
        styleValue({ color: "red\\3B background:blue" }),
        "color:red\\\\3B background:blue",
      );
      // The name is escaped too.
      assert.equal(
        styleValue({ "color;background": "red" }),
        "color\\3B background:red",
      );
      // Non-structural chars (`{`/`}`/`<`) are left as-is (invalid → dropped by
      // the browser); values without `;`/`\` are untouched.
      assert.equal(styleValue({ color: "a}b{c<d" }), "color:a}b{c<d");
      assert.equal(styleValue({ width: "10px" }), "width:10px");
    });
  });

  describe("camelCase style key warning", () => {
    const captureWarns = (fn: () => void) => {
      const calls: string[] = [];
      const original = console.warn;
      console.warn = (msg: string) => calls.push(msg);
      try {
        fn();
      } finally {
        console.warn = original;
      }
      return calls;
    };

    it("warns once and suggests kebab-case for a camelCase key", () => {
      const calls = captureWarns(() => {
        styleValue({ paddingTop: "4px" });
        styleValue({ paddingTop: "8px" });
      });
      assert.equal(calls.length, 1);
      assert.match(calls[0], /`paddingTop` is not a CSS property name/);
      assert.match(calls[0], /`padding-top`/);
    });

    it("adds the leading dash for a lowercase vendor prefix", () => {
      const calls = captureWarns(() => {
        styleValue({ msFlexAlign: "center" });
        styleValue({ webkitLineClamp: 2 });
      });
      assert.match(calls[0], /`-ms-flex-align`/);
      assert.match(calls[1], /`-webkit-line-clamp`/);
    });

    it("does not warn for kebab keys, custom properties, or case-insensitive plain names", () => {
      const calls = captureWarns(() => {
        styleValue({ "background-color": "red" });
        styleValue({ "--fooBar": "1px" });
        styleValue({ color: "red" });
        styleValue({ Color: "red", COLOR: "red" });
      });
      assert.equal(calls.length, 0);
    });

    it("warns when NaN or 0n drops a declaration", () => {
      const calls = captureWarns(() => {
        assert.equal(styleValue({ width: NaN }), "");
        assert.equal(styleValue({ width: 0n }), "");
        assert.equal(styleValue({ width: 0 }), "width:0");
      });
      assert.equal(calls.length, 2);
      assert.match(calls[0], /`width` style value `NaN` drops the declaration/);
      assert.match(calls[1], /`width` style value `0n` drops the declaration/);
    });
  });
});
