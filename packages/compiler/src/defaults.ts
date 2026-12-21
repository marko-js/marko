import type { PackageJSON } from "./util/environment";

export const defaultAssets =
  /\.(css(\.[cm]?[jt]s)?|less|s[ac]ss|styl(us)?|p(ost)?css|sss|png|jpe?g|gif|svg|ico|webp|avif|mp4|webm|ogg|mp3|wav|flac|aac|woff2?|eot|ttf|otf)$/;

/**
 * The translator a project's root package.json picks: the request for it, or the two
 * runtimes it depends on when there is no choosing between them.
 */
export function detectTranslator(
  pkg: PackageJSON | null,
  legacy = false,
): string | [string, string] {
  const translatorReg = /^(?:@marko\/|marko-)runtime-/;
  let translator: string | undefined;

  if (pkg) {
    // `marko` gives the translator for its own version (marko@5's compiles both APIs).
    const marko =
      pkg.dependencies?.marko ||
      pkg.peerDependencies?.marko ||
      pkg.devDependencies?.marko;
    if (marko && !legacy) return "marko/translator";

    for (const deps of [
      pkg.dependencies,
      pkg.peerDependencies,
      pkg.devDependencies,
    ]) {
      for (const name in deps) {
        if (translatorReg.test(name)) {
          if (translator && translator !== name) return [translator, name];

          translator = name;
        }
      }
    }

    if (marko && translator === "@marko/runtime-tags")
      return "marko/translator";
  }

  return translator ? translator + "/translator" : "marko/translator";
}
