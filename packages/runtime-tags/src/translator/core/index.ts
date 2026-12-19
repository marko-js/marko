import runtimeInfo from "../util/runtime-info";

// Data alone: each hook is named by an id the translator's `load` gives it by, on first use.
const statement = { statement: true, rawOpenTag: true };
const openTagOnly = { openTagOnly: true };
const controlFlow = { controlFlow: true };
const rawText = { text: true, preserveWhitespace: true };

export default {
  taglibId: runtimeInfo.taglibId,
  "<attrs>": { migrate: hook("attrs", "migrate") },
  "<await>": {
    analyze: hook("await", "analyze"),
    translate: hook("await", "translate"),
    types: types("await"),
  },
  "<class>": { parse: hook("class", "parse"), parseOptions: statement },
  "<client>": { parse: hook("client", "parse"), parseOptions: statement },
  "<const>": {
    analyze: hook("const", "analyze"),
    translate: hook("const", "translate"),
    parseOptions: openTagOnly,
    types: types("const"),
  },
  "<debug>": {
    analyze: hook("debug", "analyze"),
    translate: hook("debug", "translate"),
    parseOptions: openTagOnly,
    types: types("debug"),
  },
  "<define>": {
    analyze: hook("define", "analyze"),
    translate: hook("define", "translate"),
    types: types("define"),
  },
  "<effect>": { migrate: hook("effect", "migrate"), types: types("effect") },
  "<else-if>": {
    analyze: hook("if", "analyze"),
    translate: hook("if", "translate"),
    parseOptions: controlFlow,
  },
  "<else>": {
    analyze: hook("if", "analyze"),
    translate: hook("if", "translate"),
    parseOptions: controlFlow,
  },
  "<export>": { parse: hook("export", "parse"), parseOptions: statement },
  "<for>": {
    analyze: hook("for", "analyze"),
    translate: hook("for", "translate"),
    parseOptions: controlFlow,
  },
  "<html-comment>": {
    analyze: hook("html-comment", "analyze"),
    translate: hook("html-comment", "translate"),
    parseOptions: { text: true },
    types: types("html-comment"),
  },
  "<html-script>": {
    types: types("html-script"),
    html: true,
    parseOptions: rawText,
  },
  "<html-style>": {
    types: types("html-style"),
    html: true,
    parseOptions: rawText,
  },
  "<id>": {
    analyze: hook("id", "analyze"),
    translate: hook("id", "translate"),
    parseOptions: openTagOnly,
    types: types("id"),
  },
  "<if>": {
    analyze: hook("if", "analyze"),
    translate: hook("if", "translate"),
    parseOptions: controlFlow,
  },
  "<import>": { parse: hook("import", "parse"), parseOptions: statement },
  "<let>": {
    analyze: hook("let", "analyze"),
    translate: hook("let", "translate"),
    parseOptions: openTagOnly,
    types: types("let"),
  },
  "<lifecycle>": {
    analyze: hook("lifecycle", "analyze"),
    translate: hook("lifecycle", "translate"),
    parseOptions: openTagOnly,
    types: types("lifecycle"),
  },
  "<log>": {
    analyze: hook("log", "analyze"),
    translate: hook("log", "translate"),
    parseOptions: openTagOnly,
    types: types("log"),
  },
  "<return>": {
    analyze: hook("return", "analyze"),
    translate: hook("return", "translate"),
    parseOptions: openTagOnly,
  },
  "<script>": {
    parse: hook("script", "parse"),
    analyze: hook("script", "analyze"),
    translate: hook("script", "translate"),
    parseOptions: rawText,
    types: types("script"),
  },
  "<server>": { parse: hook("server", "parse"), parseOptions: statement },
  "<show>": {
    analyze: hook("show", "analyze"),
    translate: hook("show", "translate"),
    parseOptions: controlFlow,
    types: types("show"),
  },
  "<static>": { parse: hook("static", "parse"), parseOptions: statement },
  "<style>": {
    analyze: hook("style", "analyze"),
    translate: hook("style", "translate"),
    parseOptions: {
      html: false,
      text: true,
      rawOpenTag: true,
      preserveWhitespace: true,
    },
  },
  "<try>": {
    analyze: hook("try", "analyze"),
    translate: hook("try", "translate"),
    types: types("try"),
  },
};

// The id the translator's `load` gives the hook `name` of the core module `tag` by.
function hook(tag: string, name: string) {
  return `${tag}:${name}`;
}

function types(tag: string) {
  return `${runtimeInfo.name}/tags/${tag}.d.marko`;
}
