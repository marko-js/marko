import {
  createAnalysisState,
  getSupportingFiles,
} from "@marko/compiler/internal/translator";

export const getClassState = createAnalysisState(() => ({}));
const kinds = ["style", "component", "component-browser"];
const manifestKinds = [...kinds, "browser.json"];

export default function getComponentFiles({ hub: { file } }) {
  const state = getClassState(file);

  if (state.componentFiles) {
    return state.componentFiles;
  }

  const files = getSupportingFiles(
    file.opts.filename,
    file.markoOpts.browserManifests ? manifestKinds : kinds,
    "class",
  );
  if (files.component) state.hasComponent = true;
  if (files["component-browser"]) state.hasComponentBrowser = true;
  return (state.componentFiles = {
    styleFile: request(files.style),
    packageFile: request(files["browser.json"]),
    componentFile: request(files.component),
    componentBrowserFile: request(files["component-browser"]),
  });
}

function request(entry) {
  return entry && `./${entry}`;
}
