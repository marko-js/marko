import assert from "assert";
import fs from "fs";
import { createRequire } from "module";
import path from "path";
import * as timers from "timers/promises";

import * as compiler from "@marko/compiler";
import jsBeautify from "js-beautify";

const { html_beautify, js_beautify } = jsBeautify;

import { DEFAULT_RENDER_ID } from "../common/meta";
import type { Input } from "../common/types";
import * as tagsTranslator from "../translator";
import {
  type ChunkSizes,
  createServerRunner,
  getSizes,
  type Sizes,
} from "./utils/bundle";
import { captureConsole, type ConsoleRecord } from "./utils/capture-console";
import createBrowser from "./utils/create-browser";
import { normalizeStructuralIds } from "./utils/get-node-info";
import {
  type LoadFault,
  waitForPendingModules,
} from "./utils/import-with-context";
import {
  applyPatchResponse,
  isPatchResponse,
  patchBodyLines,
  patchBuild,
  type PatchResponseStep,
} from "./utils/patch-response";
import {
  type Destroy,
  type Flush,
  type FlushType,
  isDestroy,
  isFlush,
  isNamed,
  isNavigate,
  isThrows,
  isRelease,
  isWait,
  type Navigate,
  resetResolveState,
  resolveAfter,
  type Throws,
  type Wait,
  waitForPendingPromises,
} from "./utils/resolve";
import { allTestsPassed, snap } from "./utils/snap";
import {
  stripDebugRuntime,
  stripOptimizeRuntime,
} from "./utils/strip-inline-runtime";
import createMutationTracker, {
  formatBody,
  type PageCompare,
} from "./utils/track-mutations";

const require = createRequire(import.meta.url);

type Step =
  | Input
  | Wait
  | Flush
  | Destroy
  | Throws
  | Navigate
  | PatchResponseStep
  | ((document: Document) => unknown);
type Steps = [Input, ...Step[]];
export type TestConfig = {
  steps?: Steps | ((signal?: AbortSignal) => Steps | Promise<Steps>);
  embedded?: true;
  equivalent?: boolean;
  /**
   * Completes lazy load module scripts in the given order (file names);
   * unlisted load scripts follow in document order.
   */
  load_order?: string[];
  /**
   * Rejects any dynamic chunk import whose specifier contains one of these
   * substrings, simulating a network-level lazy-chunk load failure.
   */
  reject_load?: string[];
  /**
   * Rejects the first dynamic chunk import whose specifier contains one of
   * these substrings, then lets it load (a network blip).
   */
  reject_load_once?: string[];
  /**
   * Delays any dynamic chunk import whose specifier contains one of these
   * substrings to the next `resolveAfter` tick, past the next animation frame.
   */
  delay_load?: string[];
  /**
   * Keeps lazy load module scripts, and dynamic imports, whose file name
   * contains one of these substrings in flight until a `release` step lands
   * them; a patch waiting on one is not awaited, and must have applied by
   * the end of the steps.
   */
  hold_load?: string[];
  /**
   * Streams this many extra flushes into the document before the page's
   * entry module runs, simulating a bundle that loads slower than the
   * server streams (reordered content lands before resume starts).
   */
  entry_delay?: number;
  /** Aborts the SSR render once the first flush streams, simulating a disconnect. */
  abort_ssr?: boolean;
  error_dom?: boolean;
  error_html?: boolean;
  skip_optimize?: boolean;
  /** Debug intentionally logs a dev-only diagnostic the optimized build cannot. */
  skip_parity?: boolean;
  // A fixture whose patches are MEANT to reject declares it; anything else
  // rejecting fails the test rather than snapshotting the navigation.
  expect_rejection?: boolean;
  /**
   * Later steps still run after a rejected patch: they patch again only if no entry
   * of it applied (the page is as it was), and else only read what it left.
   */
  stay_on_rejection?: true;
  /** Compares a patched page's control defaults, not live values, with a fresh
   * render: a patch moves a plain field's default and leaves what it shows. */
  compare_defaults?: boolean;
  skip_dom?: boolean;
  skip_html?: boolean;
  skip_csr?: boolean;
  skip_ssr?: boolean;
  error_compiler?: true | string[];
  /**
   * Compiles the error fixture as if a coding agent were driving the terminal,
   * so the snapshot captures the compiler's cheat-sheet fix-guide.
   */
  fix_guide?: boolean;
  /** Compiles the fixture with a custom `runtimeId` compiler option. */
  runtime_id?: string;
  /** Rejections a run leaves unhandled by design (`String(reason)`), by run. */
  unhandled_rejections?: Partial<Record<Run, string[]>>;
  /** Compiles the fixture with the `patches` compiler option. */
  patches?: boolean;
  /** Patch: never compare a patched page with a fresh render of its input: a caught `<try>`
   * keeps its `@catch`, or client effects leave state. */
  skip_fresh_render?: boolean;
  /** Patch: a step's input has no document that finishes, as with a promise the server never
   * settles: skips the fresh-render comparison and the size check. */
  skip_documents?: boolean;
  /** Patch: applies a step's patch while the document is still
   * streaming; by default the remaining flushes land first. */
  patch_while_streaming?: boolean;
  /** Patch: the build the server names after the document renders (a deploy),
   * which every patch it renders carries. */
  patch_build?: string;
  /** Patch: why patching a step's input again changes the page (or rejects);
   * the ssr test fails once it no longer does. */
  same_input_divergence?: string;
};
type Run = `${"debug" | "optimize"} ssr` | "debug csr";

// `scripts/test-parallel` fans the fixtures across CPU cores by giving each
// worker a subset of round-robin "slots" via the env below: a fixture runs here
// when `index % slotTotal` is one of this worker's slots. Round-robin keeps the
// expensive fixtures spread evenly across workers. With no env set (any run
// outside that script, such as `pnpm run test:serial`) `slots` is null and
// every fixture runs.
const slotTotal = Number(process.env.MARKO_TEST_SLOT_TOTAL) || 1;
const slots = process.env.MARKO_TEST_SLOTS
  ? new Set(process.env.MARKO_TEST_SLOTS.split(",").map(Number))
  : null;
function inShard(index: number) {
  return slots === null || slots.has(index % slotTotal);
}

function noop() {}

// Sets the override rather than an agent marker, which a terminal's
// `MARKO_AGENT_FIX_GUIDE=0` would beat.
function forceCodingAgent() {
  const prev = process.env.MARKO_AGENT_FIX_GUIDE;
  process.env.MARKO_AGENT_FIX_GUIDE = "1";
  return () => {
    if (prev === undefined) delete process.env.MARKO_AGENT_FIX_GUIDE;
    else process.env.MARKO_AGENT_FIX_GUIDE = prev;
  };
}

describe("runtime-tags/translator", () => {
  testFixtures();
});

describe("translator-interop", () => {
  testFixtures(true);
});

function testFixtures(interop?: true) {
  const translator = interop
    ? require.resolve("marko/translator")
    : tagsTranslator;
  const fixturesDir = path.join(
    import.meta.dirname,
    interop ? "fixtures-interop" : "fixtures",
  );
  let fixtureIndex = 0;
  for (const entry of fs.readdirSync(fixturesDir)) {
    if (entry.endsWith(".skip")) continue;
    if (!inShard(fixtureIndex++)) continue;

    describe(entry, () => {
      const fixtureDir = path.join(fixturesDir, entry);
      const resolve = (file: string) => path.join(fixtureDir, file);
      const relativeFixtureDir = path.relative(process.cwd(), fixtureDir);
      const templateFile = resolve("template.marko");
      const testFile = resolve("test.ts");
      // A present-but-broken `test.ts` must fail loudly; only an absent file is
      // optional (mirrors the `templateFile` guard below).
      const config: TestConfig = fs.existsSync(testFile)
        ? (require(testFile).config ?? {})
        : {};
      const hasCompilerError = !!config.error_compiler;
      // Render logs by file, then mode, for the parity check below.
      const renderLogs = new Map<string, Map<string, string>>();
      const usesPatches = !!config.patches;
      const skipHTML = config.skip_html;
      const skipDOM = config.skip_dom;
      const stripFixtureDir = async (str: string | Promise<string>) =>
        (await str).replaceAll(relativeFixtureDir, "__tests__");

      // The optimize sizes gate never runs for these fixtures, so a leftover
      // `sizes.json` would otherwise go stale silently.
      if (hasCompilerError || config.skip_optimize) {
        const sizesFile = resolve("sizes.json");
        after(function noSizesFile() {
          if (process.env.UPDATE_EXPECTATIONS) {
            fs.rmSync(sizesFile, { force: true });
          } else {
            assert(
              !fs.existsSync(sizesFile),
              `unexpected sizes.json for "${entry}" — run \`pnpm run test:update\``,
            );
          }
        });
      }

      if (!fs.existsSync(templateFile)) {
        // A removed fixture leaves only its ignored `dist`; `test:update` removes
        // what it generated, and anything else means the template is missing.
        if (fs.readdirSync(fixtureDir).some((file) => file !== "dist")) {
          it("template", () => {
            if (process.env.UPDATE_EXPECTATIONS) {
              fs.rmSync(resolve("sizes.json"), { force: true });
              fs.rmSync(resolve("__snapshots__"), {
                recursive: true,
                force: true,
              });
            }
            assert.deepStrictEqual(
              fs.readdirSync(fixtureDir).filter((file) => file !== "dist"),
              [],
              `Template missing for fixture: ${relativeFixtureDir}`,
            );
          });
        }
        return;
      }

      for (const mode of config.skip_optimize
        ? (["debug"] as const)
        : (["debug", "optimize"] as const)) {
        describe(mode, () => {
          const optimize = mode === "optimize";
          const equivalent = config.equivalent !== false;
          const skipSSR =
            hasCompilerError || skipDOM || skipHTML || config.skip_ssr;
          // A patch fixture's csr test replays its patch run against a client
          // render of the same steps (`oracle`), since patches only resume.
          const skipCSR =
            optimize || hasCompilerError || skipDOM || config.skip_csr;
          const stats: {
            dom?: Record<string, ChunkSizes | Sizes>;
            html?: Sizes;
            patch?: Sizes;
          } = {};
          const browsers: ReturnType<typeof createBrowser>[] = [];
          // Each page fails its own loads (`reject_load_once` counts per page).
          const loadFault = (): LoadFault | undefined => {
            const rejectedOnce = new Set<string>();
            return (
              (config.reject_load ||
                config.reject_load_once ||
                config.delay_load ||
                config.hold_load) &&
              ((id: string) => {
                // Only a fixture asset can fail to load, never a runtime module
                // (the prebuilt runtime splits `dom/load.ts` into a chunk).
                if (id.includes("/dist/dom-")) return;
                // Names match the asset's file, never a directory above it.
                const file = path.basename(id);
                const named = (names?: string[]) =>
                  names?.some((s) => file.includes(s));
                return named(config.reject_load) ||
                  (named(config.reject_load_once) &&
                    !rejectedOnce.has(id) &&
                    rejectedOnce.add(id))
                  ? "reject"
                  : named(config.delay_load)
                    ? "delay"
                    : named(config.hold_load)
                      ? "hold"
                      : undefined;
              })
            );
          };

          // Mocha retains suite closures for the entire run, so the cached
          // browsers/bundles are released once the fixture finishes to keep
          // memory from growing with the fixture count.
          after(() => {
            for (const browser of browsers) {
              browser.window.close();
            }
            browsers.length = 0;
            getModeOpts.reset();
            // The runner can survive in mocha's suite graph, so the fixture's
            // server module is dropped explicitly.
            ssrRunner.peek()?.then(
              (runner) => runner.disposeServer(),
              () => {},
            );
            ssrRunner.reset();
            plainRunner.peek()?.then(
              (runner) => runner.disposeServer(),
              () => {},
            );
            plainRunner.reset();
            csr.reset();
            ssr.reset();
            oracle.reset();
          });
          const getModeOpts = once((): compiler.Config => ({
            translator,
            // A compile cache is scoped to one configuration, and the
            // per-fixture `optimizeKnownTemplates` are part of it.
            cache: new Map(),
            runtimeId: config.runtime_id,
            writeVersionComment: false,
            babelConfig: {
              babelrc: false,
              configFile: false,
              browserslistConfigFile: false,
            },
            optimize,
            patches: usesPatches,
            optimizeKnownTemplates: optimize
              ? (
                  fs.readdirSync(fixtureDir, {
                    recursive: true,
                  }) as string[]
                )
                  .filter((f) => f.endsWith(".marko"))
                  .map((f) => path.join(fixtureDir, f))
              : undefined,
          }));

          const ssrRunner = once(() =>
            createServerRunner(
              fixtureDir,
              { template: "./template.marko" },
              getModeOpts(),
              interop,
            ),
          );
          // The client render a patch fixture's oracle replays: a plain build.
          const plainRunner = once(() =>
            createServerRunner(
              fixtureDir,
              { template: "./template.marko" },
              { ...getModeOpts(), cache: new Map(), patches: false },
              interop,
              "plain",
            ),
          );

          const snapMode = async (
            fn: () => unknown,
            file: string,
            expectErr?: boolean,
            actualFile?: string,
          ) => {
            const resolvedFile =
              expectErr && actualFile ? `${actualFile}.error.txt` : file;
            const actual = await snap(
              fn,
              fixtureDir,
              optimize
                ? resolvedFile
                : resolvedFile.replace(/(\.[^.]+)$/, ".debug$1"),
              expectErr,
              actualFile &&
                (optimize
                  ? actualFile
                  : actualFile.replace(/(\.[^.]+)$/, ".debug$1")),
            );
            if (resolvedFile.startsWith("render")) {
              let logs = renderLogs.get(resolvedFile);
              if (!logs) renderLogs.set(resolvedFile, (logs = new Map()));
              logs.set(mode, actual);
            }
          };

          const snapCompile = async (output: "html" | "dom") => {
            if (hasCompilerError) {
              await snapMode(
                () => {
                  // The fix-guide only fires for an agent-driven terminal and a
                  // translator resolved from a specifier, so force both here.
                  const restore = config.fix_guide ? forceCodingAgent() : noop;
                  try {
                    for (const f of Array.isArray(config.error_compiler)
                      ? config.error_compiler.map(resolve)
                      : [templateFile]) {
                      const opts: compiler.Config = {
                        ...getModeOpts(),
                        ...(config.fix_guide && {
                          translator: "@marko/runtime-tags/translator",
                        }),
                        linkAssets: { runtime: "asset-runtime", onAsset() {} },
                        output,
                      };
                      // Recovery returns analyze errors as diagnostics, so anything it
                      // throws must be the snapshot's error (own cache: a setting differs).
                      compiler.compileFileSync(f, {
                        ...opts,
                        errorRecovery: true,
                        cache: new Map(),
                      });
                      compiler.compileFileSync(f, opts);
                    }
                  } finally {
                    restore();
                  }
                },
                `error-compile-${output}.txt`,
                true,
              );
              return;
            }

            await snapMode(async () => {
              const runner = await ssrRunner();
              const { snapshot, sizes } = await runner[`${output}Bundle`]();
              if (optimize && sizes) stats.dom = sizes;
              return stripFixtureDir(snapshot);
            }, `${output}.bundle.js`);
          };

          const csr = once(async () => {
            resetResolveState();
            const browser = createBrowser();
            browsers.push(browser);
            const runClient = (await ssrRunner()).clientRunner!;
            const { document } = browser.window;
            const { input, steps } = await getSteps(config);
            const tracker = createMutationTracker(
              browser,
              config.unhandled_rejections?.["debug csr"],
              undefined,
              usesPatches ? config.runtime_id || "M" : undefined,
            );
            try {
              const { template, run } = await runClient(
                browser.ctx,
                loadFault() || undefined,
              );
              const instance = template.mount(
                input,
                document.body,
                "afterbegin",
              );
              tracker.logRender(input);

              await runSteps(steps, tracker, browser, run, {
                onInput(build) {
                  const input = build();
                  instance.update(input);
                  tracker.logUpdate(input);
                },
                onDestroy() {
                  instance.destroy();
                },
              });
            } catch (err) {
              // A run that throws still removes its listeners before its error stands.
              await tracker.cleanup().catch(() => {});
              throw err;
            }

            await tracker.cleanup();
            return { browser, tracker };
          });

          const ssr = once(() => runSSR());
          const oracle = once(() => runSSR(true));
          const runSSR = async (withClient?: boolean) => {
            resetResolveState();
            const runner = await ssrRunner();
            const abortController = config.abort_ssr
              ? new AbortController()
              : undefined;
            let input!: Input;
            let steps!: Step[];
            const chunks: string[] = [];
            const patches: string[] = [];
            // The header each input's request sent, alongside its flushes.
            const patchHeaders: string[] = [];
            // Each applied response's index and input, whose document it must cost less than.
            const docInputs: [number, Input][] = [];
            const logs: ConsoleRecord[][] = [];
            let server!: Awaited<ReturnType<typeof runner.runServer>>;
            let template!: (typeof server)["template"];
            const capture = captureConsole();

            try {
              ({ template } = server = await runner.runServer());
              // The timers a fixture's steps start race the render's first
              // flush from one event-loop phase, whichever tests ran before.
              await timers.setTimeout();
              ({ input, steps } = await getSteps(
                config,
                abortController?.signal,
              ));
              // A patch server names its build, as an integration does.
              server.setPatchBuild?.(patchBuild);
              if (abortController) {
                input.$global = {
                  ...(input.$global as any),
                  signal: abortController.signal,
                };
              }
              let aborted = false;
              try {
                for await (const data of template.render(
                  config.embedded
                    ? {
                        ...input,
                        $global: {
                          ...(input.$global as any),
                          renderId: "embedded",
                        },
                      }
                    : input,
                )) {
                  chunks.push(data);
                  logs.push(capture.records());
                  if (abortController && !aborted) {
                    aborted = true;
                    // The abort rejects the pending read, ending the stream.
                    abortController.abort();
                  }
                }
              } catch (err) {
                // The disconnect is the point; anything else still throws.
                if (!aborted || (err as Error).name !== "AbortError") throw err;
              }
              if (abortController) {
                // Hold the capture open past the inputs' settlement so late
                // renders from a stranded body reach the snapshot.
                await new Promise((resolve) => setTimeout(resolve, 1100));
                logs.push(capture.records());
              }
            } finally {
              resetResolveState();
              capture.cleanup();
            }
            if (usesPatches) {
              const html = chunks.join("");
              assertSecretsRendered(html, () => html, `"${entry}" document`);
            }

            const browser = createBrowser(
              runner.assets,
              config.load_order,
              loadFault() || undefined,
            );
            browsers.push(browser);
            const { window } = browser;
            const flushNext = browser.stream(chunks);
            // As in a browser, a resumed chunk's work schedules its own flush; a
            // missing one leaves it pending.
            const flushAndResume = async () => {
              hasFlush = flushNext();
              await browser.runAsyncScripts();
            };
            // The document a fresh request for a step's input loads.
            const renderFresh = async (input: Input) => {
              const capture = captureConsole();
              const freshChunks: string[] = [];
              try {
                resetResolveState();
                for await (const data of template.render(input)) {
                  freshChunks.push(data);
                }
              } finally {
                resetResolveState();
                capture.cleanup();
              }
              return freshChunks;
            };
            // Attach the tracker's error listener before the first flush so
            // errors thrown by inline resume scripts in it aren't swallowed.
            const tracker = createMutationTracker(
              browser,
              config.unhandled_rejections?.[`${mode} ssr`],
              config.expect_rejection ? /^A patch rejected/ : undefined,
              usesPatches ? config.runtime_id || "M" : undefined,
            );
            let hasFlush = false;
            try {
              hasFlush = flushNext();
              for (let i = config.entry_delay || 0; i && hasFlush; i--) {
                hasFlush = flushNext();
              }
              const drainFlushes = async () => {
                while (hasFlush) {
                  await resolveAfter(0, 1);
                  tracker.beginUpdate();
                  await flushAndResume();
                  tracker.logUpdate();
                }
              };

              for (const group of logs) {
                for (const { type, args } of group) {
                  window.console[type](...args);
                }
              }

              await browser.runAsyncScripts(() => tracker.logRender(input));
              const { patch, run } =
                browser.ctx as typeof import("@marko/runtime-tags/dom") &
                  typeof import("@marko/runtime-tags/dom/patch");
              // The live page's `$global`, which names its render.
              const pageGlobal = {
                renderId: config.embedded ? "embedded" : DEFAULT_RENDER_ID,
              };
              // A client render replaying the steps is ground truth for a patched
              // page, most of all once a client step leaves the server's view.
              let client = withClient
                ? await mountClient(
                    (await plainRunner()).clientRunner!,
                    input,
                    config.runtime_id || "M",
                  )
                : undefined;
              let rejected = false;
              const held: Promise<unknown>[] = [];
              // A held response leaves the page behind the client render until
              // it lands, so the two compare once every held patch has.
              let comparesOnceLanded = false;
              let landing = 0;
              // The latest input's response.
              let response: ReturnType<typeof streamPatch> | undefined;
              // The latest response whose failure the log reported.
              let reportedFailure: typeof response;
              // A body a response created applies its patches as the client's value settles: one
              // failing there fails the response after its step, and the page navigates then.
              // Read after each step on the page, before each input's response, and at the end.
              const reportLateFailure = () => {
                if (!response?.failed || reportedFailure === response) {
                  return true;
                }
                reportedFailure = response;
                client = undefined;
                if (!config.expect_rejection) {
                  throw new Error(
                    "A patch unexpectedly rejected (set `expect_rejection` if intended).\n" +
                      tracker.getLastLog(),
                  );
                }
                rejected = true;
                tracker.logStatus("## Patch rejected (navigate)");
                return !!config.stay_on_rejection;
              };
              // Whether any response of the run reported once stopped: one a later `patch()`
              // stopped may still have a flush waiting, which lands steps later.
              let reportedStopped = false;
              // A page `patch()` stops the latest response at once, so the harness marks
              // it stopped as that `patch()` returns: an input's, or a crafted response's.
              const supersede = () => response?.superseded();
              const startPatch = () => {
                const started = streamPatch(patch, pageGlobal, server, () => {
                  reportedStopped = true;
                });
                supersede();
                return started;
              };

              // Until a client-side step diverges the page from what the
              // server would render for the same input, every applied patch
              // must leave the DOM as a fresh render of that input would.
              let diverged = false;
              const assertPatchedLikeFresh = async (input: Input) => {
                const freshChunks = await renderFresh(input);
                // The fresh page resumes like the live one did, so client
                // effects and reorders land on both sides.
                const fresh = createBrowser(
                  runner.assets,
                  config.load_order,
                  loadFault() || undefined,
                );
                browsers.push(fresh);
                const freshFlush = fresh.stream(freshChunks);
                while (freshFlush());
                await fresh.runAsyncScripts();
                // Ids compare by the nodes sharing them: content the client renders mints its own.
                const expected = formatClientPage(
                  fresh.window.document,
                  config.compare_defaults ? "defaults" : "values",
                  config.runtime_id,
                );
                // Effects the patch re-ran render on the scheduler's next
                // frame turn, as the fresh page's did before its snapshot.
                browser.flush("raf");
                await timers.setImmediate();
                await timers.setImmediate();
                const actual = formatClientPage(
                  browser.window.document,
                  config.compare_defaults ? "defaults" : "values",
                  config.runtime_id,
                );
                if (expected !== actual) {
                  throw new Error(
                    `A patch left the page unlike a fresh render of ${JSON.stringify(input)}.\n--- fresh render\n${expected}\n--- patched page\n${actual}\n`,
                  );
                }
              };
              const assertPatchedLikeClient = async (step: string) => {
                browser.flush("raf");
                client!.browser.flush("raf");
                await timers.setImmediate();
                await timers.setImmediate();
                // Live values and every default that differs: a patch writes each as a client render does.
                const expected = formatClientPage(
                  client!.browser.window.document,
                  "all",
                  config.runtime_id,
                );
                const actual = formatClientPage(
                  browser.window.document,
                  "all",
                  config.runtime_id,
                );
                if (expected !== actual) {
                  throw new Error(
                    `A patched page left a client render of the same steps after ${step}.\n--- client render\n${expected}\n--- patched page\n${actual}\n`,
                  );
                }
              };
              // Patching the input the page shows again does to values the client computes what a
              // client update to it does; only the oracle's run asks (its renders reach no snapshot).
              let sameInputDiverged = false;
              const assertSameInputLikeClient = async (input: Input) => {
                if (!withClient || hasFlush) return;
                tracker.beginUpdate();
                const previous = response!;
                const same = (response = startPatch());
                if (previous.ended) assertCommittedOnce(previous);
                let applied: 0 | 1 = 1;
                for await (const flush of template.patch(
                  input,
                  new Headers(same.headers),
                )) {
                  await same.send(flush);
                  const result = same.result();
                  if (typeof result === "object") {
                    await resolveAfter(0, 1);
                    await browser.runAsyncScripts();
                  }
                  if (!(applied = await result)) break;
                }
                if (applied) await same.end();
                browser.flush("raf");
                await timers.setImmediate();
                await timers.setImmediate();
                const changes = tracker.takeChanges().sort();
                // A navigation's input is new data, so the client takes a copy; with no
                // client render to ask, nothing may change.
                const expected = client
                  ? (await client.updateChanges(copyPlain(input))).sort()
                  : [];
                if (applied && String(changes) === String(expected)) return;
                if (config.same_input_divergence) {
                  sameInputDiverged = true;
                  return;
                }
                throw new Error(
                  `Patching ${JSON.stringify(input)} again ${applied ? "did not do what a client update to it does" : "rejected"} (set \`same_input_divergence\` if known).\n--- client update\n${expected.join("\n")}\n--- patch\n${changes.join("\n")}`,
                );
              };
              await runSteps(steps, tracker, browser, run, {
                onFlush: hasFlush ? flushAndResume : undefined,
                onStep: () => {
                  diverged = true;
                },
                onPatchResponse: supersede,
                afterStep:
                  usesPatches || withClient
                    ? async (update) => {
                        if (!reportLateFailure()) return false;
                        // A thrown step's error has no client render to compare.
                        if (isThrows(update)) client = undefined;
                        if (!client) return;
                        if (landing) {
                          // A step's assertions describe the lagging page; one failing
                          // here skips the rest of its step, so actions go first.
                          await client.apply(update).catch(assertionsOnly);
                          await client.settle();
                          return;
                        }
                        await client.apply(update);
                        // A document still streaming is not yet the page to compare.
                        if (!hasFlush) {
                          await assertPatchedLikeClient(String(update));
                        }
                      }
                    : undefined,
                onInput: usesPatches
                  ? async (build, betweenFlushes, throwsError, from) => {
                      // A navigation follows the delivered document unless the
                      // fixture wants the race with a still-streaming one.
                      if (hasFlush && !config.patch_while_streaming) {
                        await drainFlushes();
                      }
                      if (!reportLateFailure()) return false;
                      const input = build();
                      // A step whose render throws has no fresh or client
                      // render to compare.
                      if (throwsError) client = undefined;
                      const hasDocument =
                        !throwsError && !config.skip_documents;
                      const freshRenders =
                        !withClient &&
                        !hasFlush &&
                        !diverged &&
                        !config.skip_fresh_render &&
                        hasDocument;
                      tracker.beginUpdate();
                      let applied = true;
                      let abandoned = false;
                      // Whether this response waits on a held load or the streaming document.
                      let isHeld = false;
                      // How often the between-flushes step ran on the page.
                      let betweens = 0;
                      const flushes: string[] = [];
                      // One response per input, as a navigation is, from build
                      // `b`; it stops the one before at once.
                      const previous = response;
                      if (config.patch_build) {
                        server.setPatchBuild!(config.patch_build);
                      }
                      // A link click or submit starts it inside its dispatch, after the
                      // page's handlers, as a router's listener on the window does.
                      response = from
                        ? await new Promise<ReturnType<typeof streamPatch>>(
                            (resolve) => {
                              const { window } = browser;
                              const route = (ev: Event) => {
                                window.removeEventListener("click", route);
                                window.removeEventListener("submit", route);
                                ev.preventDefault();
                                resolve(startPatch());
                              };
                              window.addEventListener("click", route);
                              window.addEventListener("submit", route);
                              void from(window.document);
                            },
                          )
                        : startPatch();
                      if (previous?.ended) assertCommittedOnce(previous);
                      const { headers } = response;
                      // The token follows the build.
                      patchHeaders.push(headers["x-marko-patch"].split(";")[1]);
                      try {
                        for await (const flush of template.patch(
                          input,
                          new Headers(headers),
                        )) {
                          if (flushes.length && betweenFlushes) {
                            tracker.logUpdate(input);
                            tracker.beginUpdate();
                            const between = await betweenFlushes(
                              browser.window.document,
                            );
                            // Abandoned, the navigation aborts its response; a
                            // superseded one is left to the next `patch()`.
                            if (
                              between === "abandon" ||
                              between === "supersede"
                            ) {
                              tracker.logUpdate(between);
                              if (between === "abandon") response.abort();
                              abandoned = true;
                              break;
                            }
                            betweens++;
                            run();
                            await browser.runAsyncScripts();
                            run();
                            tracker.logUpdate(
                              isNamed(betweenFlushes)
                                ? betweenFlushes.name
                                : betweenFlushes,
                            );
                            tracker.beginUpdate();
                          }
                          flushes.push(flush);
                          // Each flush is a chunk of the response's body, whose
                          // last ends with the token line.
                          await response.send(flush);
                          const result = response.result();
                          // A held load or a still-streaming document settles
                          // the wait later; the patch must have applied by the end.
                          if (
                            typeof result === "object" &&
                            (config.hold_load || config.patch_while_streaming)
                          ) {
                            held.push(result);
                            isHeld = true;
                            landing++;
                            void Promise.resolve(result).then((landed) => {
                              landing--;
                              // A held patch that rejects loads the document,
                              // which no client render takes.
                              if (!landed) client = undefined;
                            });
                            continue;
                          }
                          if (typeof result === "object") {
                            // A deferred patch is waiting on a lazy module; load
                            // triggers schedule via setTimeout, so a macrotask
                            // tick must pass before the chunk can be imported.
                            await resolveAfter(0, 1);
                            await browser.runAsyncScripts();
                          }
                          if (!(applied = !!(await result))) break;
                        }
                        // Every flush sent: the body ends.
                        if (applied && !abandoned) await response.end();
                      } catch (err) {
                        // A response that fails to render is a document load.
                        if (!config.expect_rejection) throw err;
                        applied = false;
                      }
                      patches.push(flushes.join(""));
                      if (applied && hasDocument) {
                        docInputs.push([patches.length - 1, input]);
                      }
                      // A held or refused response has no page to compare yet.
                      if (applied && !isHeld) {
                        assertSecretsRendered(
                          patches[patches.length - 1],
                          () =>
                            browser.window.document.documentElement.outerHTML,
                          `"${entry}" patch ${patches.length}`,
                        );
                      }
                      if (throwsError) tracker.logErrors(input);
                      else tracker.logUpdate(input);
                      // A response stopped between its flushes, or a refused
                      // one, is no input a client render takes.
                      if (abandoned || !applied) client = undefined;
                      // A client render keeps the `$global` it mounted with.
                      if (
                        input.$global &&
                        !equalByValue(input.$global, client?.$global)
                      )
                        client = undefined;
                      if (client) {
                        await client.update(input);
                        // It takes a between-flushes step after the whole input, as often as the
                        // page did: the step must commute with the response's later flushes.
                        for (let i = betweens; i--;) {
                          // The step's assertions describe the page mid-response; one failing
                          // here skips the rest of its step, so actions go first.
                          await client
                            .apply(betweenFlushes!)
                            .catch(assertionsOnly);
                          await client.settle();
                        }
                      }
                      if (isHeld) {
                        if (client) comparesOnceLanded = true;
                        return applied;
                      }
                      // A between-flushes step is a client-side step, which may
                      // leave the page unlike the server's render.
                      if (applied && !betweenFlushes && freshRenders) {
                        await assertPatchedLikeFresh(input);
                      }
                      if (client && !hasFlush) {
                        await assertPatchedLikeClient(JSON.stringify(input));
                      }
                      if (applied && !abandoned) {
                        await assertSameInputLikeClient(input);
                      }
                      if (!applied) {
                        if (!config.expect_rejection) {
                          // The step's client console (a debug run warns the
                          // reason) is the diagnostic; the log has it already.
                          throw new Error(
                            "A patch unexpectedly rejected (set `expect_rejection` if intended).\n" +
                              tracker.getLastLog(),
                          );
                        }
                        rejected = true;
                        reportedFailure = response;
                        tracker.logStatus("## Patch rejected (navigate)");
                      }
                      return applied || config.stay_on_rejection;
                    }
                  : undefined,
              });
              // A held patch may wait on a document flush no step delivered: the
              // document keeps streaming, as a browser's does.
              if (hasFlush) await drainFlushes();
              // A run awaits only what it uses, as a plain one does: a client
              // render still landing after the last step stays out of the log.
              if (held.length) {
                (await Promise.all(held)).forEach((applied, i) => {
                  // A held patch rejects in the step that lands what it waits on.
                  if (!applied && config.expect_rejection) rejected = true;
                  else assert.ok(applied, `Held patch ${i + 1} did not apply.`);
                });
              }
              if (comparesOnceLanded && client) await browser.runAsyncScripts();
              // Once the run's last work ran: a response failing there fails now.
              reportLateFailure();
              // A response the page stopped never ends.
              if (response?.closed && !response.failed) {
                assert.ok(
                  response.ended || response.stopped,
                  "The last patch response never ended.",
                );
                if (response.ended) assertCommittedOnce(response);
              }
              assert.ok(!reportedStopped, "A stopped patch response reported.");
              if (
                withClient &&
                config.same_input_divergence &&
                !sameInputDiverged
              ) {
                throw new Error(
                  "Patching each input again changes nothing: drop `same_input_divergence`.",
                );
              }
              if (config.expect_rejection && !rejected) {
                throw new Error(
                  "No patch rejected (drop `expect_rejection` if the case now applies).",
                );
              }

              if (comparesOnceLanded && client) {
                await assertPatchedLikeClient("the held patches landed");
              }
            } catch (err) {
              // A run that throws still removes its listeners before its error stands.
              await tracker.cleanup().catch(() => {});
              throw err;
            }

            await tracker.cleanup();

            return {
              browser,
              tracker,
              chunks,
              patches,
              patchHeaders,
              docInputs,
              renderFresh,
            };
          };

          skipHTML || it("html", () => snapCompile("html"));
          skipDOM || it("dom", () => snapCompile("dom"));

          // Compile diagnostics live in `meta.diagnostics`, not the bundle output;
          // collect them from the html build (no extra compile). Analyze-time, so debug only.
          !optimize &&
            !hasCompilerError &&
            it("diagnostics", async () => {
              const { diagnostics } = await ssrRunner();
              await snap(
                () => {
                  const lines = diagnostics
                    .flatMap(({ id, items }) =>
                      items.map(
                        (d) =>
                          `- \`${path
                            .relative(fixtureDir, id)
                            .replace(/\\/g, "/")}\` ${d.type}: ${d.label}`,
                      ),
                    )
                    .sort();
                  return lines.length
                    ? `# Diagnostics\n\n${lines.join("\n")}\n`
                    : "";
                },
                fixtureDir,
                "diagnostics.md",
              );
            });

          // A patch template also compiles as a tag, whose input callers pass; only
          // `template.marko` compiles as the page (`embed-test-transform`).
          !optimize &&
            usesPatches &&
            !hasCompilerError &&
            it("tag", () => {
              const source = fs.readFileSync(templateFile, "utf8");
              for (const output of ["html", "dom"] as const) {
                compiler.compileSync(source, resolve("tag.marko"), {
                  ...getModeOpts(),
                  output,
                  resolveVirtualDependency: resolveVirtualPath,
                });
              }
            });

          optimize &&
            !hasCompilerError &&
            after(function sizesGate() {
              // `stats` is complete only when the whole mode ran green; on a
              // scoped or failed run both the assert and the rewrite would use
              // partial numbers.
              if (!allTestsPassed(this.test!.parent!)) return;
              const sizesFile = path.join(fixtureDir, "sizes.json");
              const actual = JSON.stringify(stats, null, 2) + "\n";
              // Assert instead of rewriting: a --grep test:update refreshes only
              // matched fixtures, so a silent rewrite would bury stale sizes.
              if (process.env.UPDATE_EXPECTATIONS) {
                fs.writeFileSync(sizesFile, actual);
              } else {
                const expected = fs.existsSync(sizesFile)
                  ? fs.readFileSync(sizesFile, "utf8")
                  : "";
                assert.strictEqual(
                  actual,
                  expected,
                  `sizes.json out of date for "${entry}" — run \`pnpm run test:update\``,
                );
              }
            });

          skipSSR ||
            it("ssr", async () => {
              await snapMode(
                async () => {
                  const {
                    tracker,
                    chunks,
                    patches,
                    patchHeaders,
                    docInputs,
                    renderFresh,
                  } = await ssr();
                  if (usesPatches) {
                    // Each wire flush is one expression; format them
                    // independently so beautify cannot glue `}{`.
                    await snapMode(
                      () =>
                        patches
                          .map((joined, i) => {
                            const held = patchHeaders[i];
                            // The build line every response opens with is the run's own.
                            const flushes = patchBodyLines(
                              joined,
                              config.patch_build,
                            )
                              .map(formatPatchFlush)
                              .filter(Boolean)
                              .join("\n");
                            return (
                              "// PATCH" +
                              (held ? " holding " + held : "") +
                              "\n" +
                              flushes
                            );
                          })
                          .join("\n\n")
                          .trimEnd() + "\n",
                      "patches.js",
                    );
                  }
                  await snapMode(async () => {
                    const pretty = html_beautify(
                      (optimize ? stripOptimizeRuntime : stripDebugRuntime)(
                        stripDefaultScript(
                          chunks.join("\n\n<!-- FLUSH -->\n\n"),
                        ),
                      ),
                      {
                        indent_size: 2,
                        wrap_line_length: 80,
                        end_with_newline: false,
                      },
                    );

                    if (optimize) {
                      stats.html = await getSizes(
                        stripDefaultScript(chunks.join("")),
                      );
                      if (usesPatches) {
                        stats.patch = await getSizes(patches.join(""));
                        // A response must cost less on the wire, raw and
                        // compressed, than the document for the same input;
                        // a larger one ships what the client already has.
                        for (const [i, input] of docInputs) {
                          // Rendered once the run is done: a render resets the
                          // resolve state a later step's `resolveAfter` reads.
                          const doc = await getSizes(
                            stripDefaultScript(
                              (await renderFresh(input)).join(""),
                            ),
                          );
                          const flush = await getSizes(patches[i]);
                          assert.ok(
                            flush.min < doc.min && flush.brotli < doc.brotli,
                            `patch response ${i} (${flush.min}b/${flush.brotli}b brotli) is not smaller than its document (${doc.min}b/${doc.brotli}b) for "${entry}"`,
                          );
                        }
                      }
                    }

                    return `${pretty}\n`;
                  }, "writes.html");
                  return tracker.getLogs();
                },
                equivalent ? "render.md" : "render-ssr.md",
                config.error_html,
                "ssr",
              );
            });

          skipCSR ||
            usesPatches ||
            it("csr", () =>
              snapMode(
                async () => stripFixtureDir((await csr()).tracker.getLogs()),
                equivalent ? "render.md" : "render-csr.md",
                config.error_dom,
                "csr",
              ));

          skipCSR ||
            !usesPatches ||
            config.error_html ||
            it("csr", () => oracle());
        });
      }

      // A diverging render log means tree shaking or debug-only assertions
      // changed behavior (silently, since each mode snapshots separately).
      if (!config.skip_optimize && !config.skip_parity) {
        after(function parity() {
          for (const [file, logs] of renderLogs) {
            const debug = logs.get("debug");
            const optimize = logs.get("optimize");
            if (debug !== undefined && optimize !== undefined) {
              // A patch page's ids are numbered per step: a debug id may name what
              // changed in a slot where the optimized one stays, so only their structure must match.
              const normalize = (log: string, debugLog?: boolean) =>
                usesPatches
                  ? log
                      .split(/^(?=# )/m)
                      .map((step) =>
                        normalizeStructuralIds(
                          step,
                          config.runtime_id,
                          false,
                          debugLog,
                        ),
                      )
                      .join("")
                  : log;
              assert.strictEqual(
                normalize(unnamedStyles(optimize)),
                normalize(unnamedStyles(debug), true),
                `${file} diverges between optimize and debug`,
              );
            }
          }
        });
      }
    });
  }
}

// A dynamic `<style>`'s custom properties spell its template id, which only a
// debug build keeps whole, so each is numbered by first use instead.
function unnamedStyles(log: string) {
  const names = new Map<string, number>();
  return log.replace(/--M_[\w-]+:/g, (name) => {
    let index = names.get(name);
    if (index === undefined) names.set(name, (index = names.size));
    return `--M_${index}:`;
  });
}

async function runSteps(
  steps: Step[],
  tracker: ReturnType<typeof createMutationTracker>,
  browser: ReturnType<typeof createBrowser>,
  run: () => void,
  opts: {
    onStep?: () => void;
    // `false` ends the run, as a rejected patch's navigation does.
    afterStep?: (
      update: Wait | Flush | ((document: Document) => unknown),
    ) => Promise<void | false>;
    // `build` makes the step's input once the run delivers it, so the promises
    // a navigation makes start with its render.
    onInput?: (
      build: () => Input,
      betweenFlushes?: (document: Document) => unknown,
      throwsError?: boolean,
      from?: (document: Document) => unknown,
    ) => void | boolean | Promise<void | boolean>;
    onFlush?: () => Promise<void>;
    // A crafted response's `patch()` ran.
    onPatchResponse?: () => void;
    onDestroy?: () => void;
  },
) {
  for (const update of steps) {
    if (isDestroy(update)) {
      // only the client tests have an instance to destroy
      if (!opts.onDestroy) break;
      tracker.beginUpdate();
      opts.onDestroy();
      run();
      tracker.logUpdate("Destroy");
    } else if (isWait(update)) {
      await update();
      await browser.runAsyncScripts();
      run();
      tracker.logUpdate();
      if ((await opts.afterStep?.(update)) === false) break;
    } else if (isRelease(update)) {
      await browser.releaseLoads();
      await browser.runAsyncScripts();
      run();
      tracker.logUpdate("Release");
    } else if (isFlush(update)) {
      opts.onStep?.();
      if (update.flushType === "stream") {
        if (opts.onFlush) {
          tracker.beginUpdate();
          await opts.onFlush();
          tracker.logUpdate();
        }
      } else {
        tracker.beginUpdate();
        browser.flush(update.flushType as Exclude<FlushType, "stream">);
        run();
        tracker.logUpdate();
      }
      if ((await opts.afterStep?.(update)) === false) break;
    } else if (isPatchResponse(update)) {
      // The patched page's own response, which a client render has no patch to apply.
      opts.onStep?.();
      tracker.beginUpdate();
      await applyPatchResponse(
        browser.window.document,
        update,
        opts.onPatchResponse,
      );
      run();
      await browser.runAsyncScripts();
      run();
      tracker.logUpdate(update);
    } else if (typeof update === "function") {
      // A named step is no page action: the page stays the server's render.
      if (!isNamed(update)) opts.onStep?.();
      tracker.beginUpdate();
      await update(browser.window.document);
      run();
      await browser.runAsyncScripts();
      run();
      if (isThrows(update)) {
        tracker.logErrors(update);
      } else {
        tracker.logUpdate(isNamed(update) ? update.name : update);
      }
      if ((await opts.afterStep?.(update)) === false) break;
    } else if (opts.onInput) {
      const between = isNavigate(update) ? update.betweenFlushes : undefined;
      const build = () =>
        isNavigate(update)
          ? typeof update.navigateInput === "function"
            ? update.navigateInput()
            : update.navigateInput
          : update;
      if (
        (await opts.onInput(
          build,
          between,
          isThrows(update),
          isNavigate(update) ? update.from : undefined,
        )) === false
      ) {
        break;
      }
    } else {
      // if new input is detected, stop testing
      // this will be covered by the client tests
      break;
    }
  }
}

async function getSteps(config: TestConfig, signal?: AbortSignal) {
  const [input = {} as Input, ...steps] =
    typeof config.steps === "function"
      ? await config.steps(signal)
      : (config.steps ?? []);
  return { input, steps };
}

// A fixture's `SECRET_…` values are ones a patch page must never send: any the
// page or a patch sends must be in markup the page renders, read only once one is sent.
function assertSecretsRendered(
  sent: string,
  getPage: () => string,
  what: string,
) {
  let markup: string | undefined;
  for (const { 0: secret, index } of sent.matchAll(/SECRET_\w*/g)) {
    if (!(markup ??= getPage().replace(scriptBodyRe, "")).includes(secret)) {
      throw new Error(
        `${what} sends ${secret}, which the page doesn't render: …${sent.slice(Math.max(0, index - 60), index + secret.length)}`,
      );
    }
  }
}
const scriptBodyRe = /(?<=<script\b[^>]*>)[\s\S]*?(?=<\/script>)/g;

function stripDefaultScript(html: string) {
  return html.replace(
    `<script async type=module src="template.marko.page.mjs"></script>`,
    "",
  );
}

function once<T>(fn: () => T) {
  let cached: T | undefined;
  return Object.assign(() => (cached ??= fn()), {
    peek: () => cached,
    reset() {
      cached = undefined;
    },
  });
}

// The body, then what its formatting drops: the head, and the text of every
// `<title>` and `<style>` (a scoped rule's class names the scope that wrote
// it, which differs for one the client created).
function formatPage(document: Document, compare: PageCompare) {
  return [
    formatBody(document.body, compare),
    formatBody(document.head, compare),
    ...Array.from(document.querySelectorAll("title,style"), formatElementText),
  ]
    .filter(Boolean)
    .join("\n");
}

function formatElementText(el: Element) {
  const text = el.textContent!.replace(/\.[cs]M_[0-9a-z]+~/g, ".M~");
  return (
    `<${el.localName}>` +
    (el.localName === "style"
      ? text.replace(ruleOfDeclarations, sortRule)
      : text)
  );
}

// Only a `<style>` that is wholly one generated rule of custom properties, set in the
// order their writes ran, which a patch needn't keep: they compare by name.
function sortRule(_: string, open: string, declarations: string) {
  return (
    open + declarations.match(declaration)!.sort(byPropertyName).join("") + "}"
  );
}

// A value is escapes, plain characters and lone slashes: no raw quote, comment opener,
// `;`, `{` or `}`, which `escapeStyleValue` always escapes.
const declarationSource = String.raw`--M_[\w-]+:(?:\\[\s\S]|\/(?!\*)|[^\\;{}"'/])*;`;
const declaration = new RegExp(declarationSource, "g");
const ruleOfDeclarations = new RegExp(
  String.raw`^(\.M~\*\{)((?:${declarationSource})+)\}$`,
);

function byPropertyName(a: string, b: string) {
  return propertyName(a).localeCompare(propertyName(b));
}

function propertyName(declaration: string) {
  return declaration.slice(0, declaration.indexOf(":"));
}

// A wire flush, formatted; the token line (`;` and the token) is no code.
function formatPatchFlush(line: string) {
  const flush = line.trimEnd();
  return flush[0] === ";"
    ? flush
    : js_beautify(flush, { indent_size: 2 }).trimEnd();
}

function resolveVirtualPath(
  _from: string,
  { virtualPath }: { virtualPath: string },
) {
  return virtualPath;
}

// Mounts the csr build and replays each step on it as the patched page takes it.
async function mountClient(
  runClient: NonNullable<
    Awaited<ReturnType<typeof createServerRunner>>["clientRunner"]
  >,
  input: Input,
  runtimeId: string,
) {
  const browser = createBrowser();
  const { template, run } = await runClient(browser.ctx);
  const instance = template.mount(
    input,
    browser.window.document.body,
    "afterbegin",
  );
  // Settled once no lazy module or awaited value is in flight and a turn changes
  // nothing; a page that never stops changing (a timer) settles after a bounded wait.
  const settle = async () => {
    for (let i = 20, html = ""; i-- && html !== getHTML();) {
      html = getHTML();
      run();
      await waitForPendingModules(browser.ctx);
      await waitForPendingPromises();
      await timers.setTimeout();
      run();
    }
  };
  const getHTML = () => browser.window.document.body.innerHTML;
  await settle();
  return {
    browser,
    settle,
    $global: input.$global,
    async update(input: Input) {
      instance.update(input);
      await settle();
    },
    /** What an update changes (nodes, values, console), as the patched page's tracker takes it. */
    async updateChanges(input: Input) {
      // One per update, so no listener outlives it; the patched page's tracker checks rejections.
      const tracker = createMutationTracker(
        browser,
        undefined,
        undefined,
        runtimeId,
      );
      tracker.logRender(input);
      tracker.takeChanges();
      tracker.beginUpdate();
      await this.update(input);
      const changes = tracker.takeChanges();
      await tracker.cleanup().catch(() => {});
      return changes;
    },
    async apply(update: Wait | Flush | ((document: Document) => unknown)) {
      if (isFlush(update)) {
        if (update.flushType !== "stream") {
          browser.flush(update.flushType as Exclude<FlushType, "stream">);
        }
      } else if (!isWait(update)) {
        await update(browser.window.document);
      }
      await settle();
    },
  };
}

// Plain objects and arrays compare by value; anything else, such as a promise
// or a function, only by identity.
function equalByValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (!isPlain(a) || !isPlain(b) || Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && equalByValue(a[key], b[key]))
  );
}

// A copy of plain objects and arrays; anything else, such as a promise or a
// function, is kept.
function copyPlain<T>(value: T): T {
  if (!isPlain(value)) return value;
  if (Array.isArray(value)) return value.map(copyPlain) as T;
  const copy: Record<string, unknown> = {};
  for (const key in value) copy[key] = copyPlain(value[key]);
  return copy as T;
}

function isPlain(value: unknown): value is Record<string, unknown> {
  if (!value || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === Array.prototype;
}

function assertionsOnly(err: unknown) {
  if (!(err instanceof assert.AssertionError)) throw err;
}

// A client render names its `<id>`s apart from the server's (`c` vs `s`):
// both number by first appearance.
function formatClientPage(
  document: Document,
  compare: PageCompare,
  runtimeId: string | undefined,
) {
  return normalizeStructuralIds(
    formatPage(document, compare).replace(classAttr, sortClassNames),
    runtimeId,
    true,
  );
}

// Class names compare as a set: `_attr_class_item` appends a name it turns on.
const classAttr = /\bclass="([^"]*)"/g;
function sortClassNames(_: string, names: string) {
  return `class="${names.split(" ").sort().join(" ")}"`;
}

// A patch response whose body the harness streams one flush at a time, each
// sent once the page has read the one before.
function assertCommittedOnce(response: { commits: number }) {
  assert.equal(
    response.commits,
    1,
    "A patch response that applied did not commit exactly once.",
  );
}

function streamPatch(
  patch: typeof import("@marko/runtime-tags/dom/patch").patch,
  $global: Parameters<typeof patch>[0],
  // The server that rendered the patch, whatever the request's build.
  server: Partial<Pick<typeof import("../html/patch"), "patchResponseHeaders">>,
  onStoppedReport: () => void,
) {
  const encoder = new TextEncoder();
  const navigation = new AbortController();
  const [headers, apply] = patch($global, navigation.signal);
  let wake!: (controller?: ReadableStreamDefaultController) => void;
  // The body's controller once the page reads again; none once it cancelled.
  let wanted = new Promise<ReadableStreamDefaultController | undefined>(
    (resolve) => (wake = resolve),
  );
  const waiters: ((applied: 0 | 1) => void)[] = [];
  const settle = (applied: 0 | 1) => {
    for (const resolve of waiters.splice(0)) resolve(applied);
  };
  // Flushes sent and flushes the page reported applied, each its line; the
  // body's first line names the build, which the page reports no apply for.
  let sent = -1;
  let applied = 0;
  const state = {
    failed: false,
    closed: false,
    ended: false,
    // The caller commits (its history) once per response that applies.
    commits: 0,
    cancelled: false,
    stopped: false,
  };
  // A stopped response reports nothing.
  const report = (fn: () => unknown) => (): undefined => {
    if (state.stopped) onStoppedReport();
    else fn();
  };
  apply(
    new Response(
      new ReadableStream(
        {
          pull: (controller) => wake(controller),
          cancel: () => {
            state.cancelled = true;
            wake();
          },
        },
        { highWaterMark: 0 },
      ),
      {
        headers: server.patchResponseHeaders!("patch", new Headers(headers)),
      },
    ),
    report(() => state.commits++),
    report(() => ++applied === sent && settle(1)),
    report(() => (state.ended = true)),
    report(() => {
      state.failed = true;
      settle(0);
    }),
  );
  return Object.assign(state, {
    headers,
    async send(flush: string) {
      const controller = await wanted;
      if (controller) {
        wanted = new Promise((resolve) => (wake = resolve));
        // The server ends every flush with a newline, and the page reports each.
        for (let at = -1; (at = flush.indexOf("\n", at + 1)) >= 0;) sent++;
        // In thirds, as a network may split it: a flush spans reads.
        const bytes = encoder.encode(flush);
        const third = Math.ceil(bytes.length / 3);
        for (let at = 0; at < bytes.length; at += third) {
          controller.enqueue(bytes.subarray(at, at + third));
        }
        await wanted;
      }
    },
    // Whether every flush sent so far applied: now, or a promise of it while
    // a flush waits (a module, a streaming body).
    result(): 0 | 1 | Promise<0 | 1> {
      return state.failed
        ? 0
        : applied === sent
          ? 1
          : new Promise((resolve) => waiters.push(resolve));
    },
    async end() {
      state.closed = true;
      (await wanted)?.close();
    },
    // The navigation's abort stops the response: its body is cancelled now.
    abort() {
      state.stopped = true;
      navigation.abort();
      assert.ok(state.cancelled, "Aborting did not stop the patch response.");
    },
    // A later `patch()` stops a response still reading at once; what it left
    // waiting settles as applied, as the page drops it.
    superseded() {
      if (!state.stopped && !state.closed && !state.failed) {
        assert.ok(
          state.cancelled,
          "A later patch() did not stop the response.",
        );
      }
      state.stopped = true;
      settle(1);
    },
  });
}
