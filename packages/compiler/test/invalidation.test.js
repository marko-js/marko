import assert from "assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { Compiler } from "@marko/compiler/core";
import { Project } from "@marko/compiler/project";
import * as translator from "@marko/runtime-tags/translator";

// The ways a host reports the same change: a file watcher, one matching files by
// extension, one that also sees directories, one naming only where it happened,
// and one asking for a check.
const reports = {
  files: (project, { files }) => project.invalidate(files),
  extensions: (project, { files }) =>
    project.invalidate(files.filter((file) => path.extname(file))),
  entries: (project, { files, dirs }) =>
    project.invalidate([...files, ...dirs]),
  parents: (project, { files, dirs }) =>
    project.invalidate([...files, ...dirs].map((file) => path.dirname(file))),
  topmost: (project, { files, dirs }) => {
    const top = [];
    for (const file of [...files, ...dirs].sort(
      (a, b) => a.length - b.length,
    )) {
      if (!top.some((dir) => file.startsWith(dir + path.sep))) top.push(file);
    }
    return project.invalidate(top);
  },
  revalidate: (project) => project.revalidate(),
};
const names = ["a", "b"];
const configs = [
  '{"tags-dir":"./alt"}',
  "{}",
  "{ bad",
  '{"<a>":{"template":"./page.marko"}}',
];

describe("compiler/project invalidation", () => {
  let root;
  beforeEach(() => {
    root = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "marko-invalidation-")),
    );
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  const at = (rel) => path.join(root, rel);
  const isDir = (file) =>
    fs.statSync(file, { throwIfNoEntry: false })?.isDirectory();
  const write = (rel, text) => {
    // Whatever is in the way of the file goes: a file where a directory is needed, or the reverse.
    for (
      let dir = path.dirname(at(rel));
      dir !== root;
      dir = path.dirname(dir)
    ) {
      if (isDir(dir) === false) fs.rmSync(dir);
    }
    fs.rmSync(at(rel), { recursive: true, force: true });
    fs.mkdirSync(path.dirname(at(rel)), { recursive: true });
    fs.writeFileSync(at(rel), text);
  };
  // Every file and directory on disk.
  const list = (dir = root, found = { files: new Set(), dirs: new Set() }) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) list(file, found).dirs.add(file);
      else found.files.add(file);
    }
    return found;
  };
  // What a project answers for the templates and directories the changes affect.
  const answers = (project, compiler = new Compiler(project)) => [
    ...["src/page.marko", "src/sub/page.marko"].map((page) => {
      try {
        return compiler.compileSync(page).code;
      } catch (err) {
        return err.message;
      }
    }),
    ...["src", "src/sub"].map((dir) => {
      const lookup = project.lookup(dir);
      return lookup.error || names.map((name) => lookup.get(name)?.template);
    }),
  ];

  for (const seed of [3, 11, 47, 62]) {
    it(`answers as a new project does after each reported change (seed ${seed})`, async () => {
      let state = seed;
      const pick = (items) =>
        items[
          Math.floor(
            ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) /
              0x100000000) *
              items.length,
          )
        ];
      write("package.json", "{}");
      write("src/page.marko", "<a/><b/>");
      write("src/sub/page.marko", "<a/><b/>");
      write("src/tags/a.marko", "<div>a</div>");
      write("src/tags/b/index.marko", "<div>b</div>");
      const live = Object.keys(reports).map((report) => {
        const project = new Project({ root, translator });
        const compiler = new Compiler(project);
        answers(project, compiler);
        return { report, project, compiler };
      });

      for (let step = 0; step < 40; step++) {
        const name = pick(names);
        const templates = [
          `src/tags/${name}.marko`,
          `src/tags/${name}/index.marko`,
          `src/tags/${name}/${name}.marko`,
          `tags/${name}.marko`,
          `src/tags/grp/${name}.marko`,
          `src/sub/tags/${name}.marko`,
          `src/alt/${name}.marko`,
        ];
        const before = list();
        let changed;
        switch (
          pick([
            "write",
            "write",
            "write",
            "remove",
            "remove",
            "swap",
            "config",
          ])
        ) {
          case "write":
            write((changed = pick(templates)), `<div>${name}${step}</div>`);
            break;
          case "remove": {
            const there = [
              ...templates,
              `src/tags/${name}`,
              "src/tags/grp",
              "src/tags",
              "src/sub/tags",
              "tags",
              "src/alt",
              "src/marko.json",
            ].filter(
              (rel) =>
                fs.existsSync(at(rel)) &&
                // No file watcher sees an empty directory go, which fails a config naming it.
                (rel !== "src/alt" || fs.readdirSync(at(rel)).length),
            );
            if (!there.length) continue;
            fs.rmSync(at(pick(there)), { recursive: true });
            break;
          }
          case "swap":
            // A file takes the place of a directory of tags.
            changed = pick([
              `src/tags/${name}`,
              "src/tags/grp",
              "src/sub/tags",
            ]);
            write(changed, `${step}`);
            break;
          case "config":
            write(
              (changed = "src/marko.json"),
              pick(configs) + " ".repeat(step),
            );
            break;
        }

        const after = list();
        const change = {
          files: [...before.files.symmetricDifference(after.files)],
          dirs: [...before.dirs.symmetricDifference(after.dirs)],
        };
        if (changed && !change.files.includes(at(changed))) {
          change.files.push(at(changed));
        }
        // A directory holding no file comes or goes unseen by a file watcher.
        if (!change.files.length) continue;

        const expected = answers(new Project({ root, translator }));
        for (const { report, project, compiler } of live) {
          await reports[report](project, change);
          assert.deepEqual(
            answers(project, compiler),
            expected,
            `${report} at step ${step}`,
          );
        }
      }
    });
  }
});
