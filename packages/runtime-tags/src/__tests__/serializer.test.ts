import assert from "node:assert/strict";
import { inspect } from "node:util";
import { runInThisContext } from "node:vm";

import { PatchSerializerState } from "../html/patches/serializer";
import type { ScopeFlush } from "../html/serializer";
import {
  dropQueuedCall,
  hasMatchingCalls,
  K_SCOPE_ID,
  pendingReadyChannel,
  queueCall,
  register,
  SerializerState,
  setDebugInfo,
  stringifyScopes,
  takeChannelDeps,
} from "../html/serializer";
import type { Boundary } from "../html/writer";

const [major, minor] = process.version
  .slice(1)
  .split(".")
  .map((v) => parseInt(v));
const hasTemporal = "Temporal" in globalThis;
const hasDurationFormat = "DurationFormat" in Intl;
const shouldTestRequestAndResponse =
  major > 24 || (major === 24 && minor >= 14);

describe("serializer", () => {
  it("example", () => {
    const data = {
      strings: "hello\nworld",
      numbers: [1, NaN, Infinity],
      booleans: [true, false],
      void: [null, undefined],
      regexps: /abc/g,
      maps: new Map([[1, 2]]),
      sets: new Set([1, 2]),
      nested: {
        object: {
          "special-keys": 1,
        },
      },
    };

    (data.nested.object as any).cyclical = data;

    assertStringify(
      data,
      `_.a={strings:"hello\\nworld",numbers:[1,NaN,Infinity],booleans:[!0,!1],void:[null,$],regexps:/abc/g,maps:new Map([[1,2]]),sets:new Set([1,2]),nested:{object:_.b={"special-keys":1}}},_.b.cyclical=_.a`,
    );
  });

  describe("primitives", () => {
    describe("undefined", () => {
      it("literal", () => assertStringify(undefined, ``));
      it("in object", () => assertStringify({ x: undefined }, `{}`));
    });

    it("null", () => {
      assertStringify(null, `null`);
    });

    describe("booleans", () => {
      it("true", () => assertStringify(true, `!0`));
      it("false", () => assertStringify(false, `!1`));
    });

    describe("string", () => {
      it("empty", () => assertStringify("", `""`));
      it("normal", () => assertStringify("test", `"test"`));
      it("backslash", () => assertStringify("a\\b", `"a\\\\b"`));
      it("long strings deduped", () => {
        const long = "1234567890123";
        assertStringify(
          { a: long, b: long, c: long },
          `{a:_.a="${long}",b:_.a,c:_.a}`,
        );
      });
      it("short strings repeated", () => {
        const short = "123456789012";
        assertStringify({ a: short, b: short }, `{a:"${short}",b:"${short}"}`);
      });
      it("special characters", () =>
        assertStringify(
          '"\b\t\n\f\r\v\0</script\u2028\u2029some other content',
          `"\\"\b\t\\n\f\\r\x0B\\x00\\x3C/script\\u2028\\u2029some other content"`,
        ));
      it("surrogate pairs stay raw", () =>
        assertStringify("a\u{1F600}b", `"a\u{1F600}b"`));
      it("surrogate pairs stay raw alongside an escaped character", () =>
        assertStringify("<a\u{1F600}b", `"\\x3Ca\u{1F600}b"`));
      it("lone surrogates escaped", () => {
        assertStringify("bad\uD800end", `"bad\\ud800end"`);
        assertStringify("bad\uDC00end", `"bad\\udc00end"`);
        assertStringify("\uD83D", `"\\ud83d"`);
        assertStringify("\uDE00\uD83D", `"\\ude00\\ud83d"`);
      });
    });

    describe("number", () => {
      it("zero", () => assertStringify(0, `0`));
      it("positive", () => assertStringify(1, `1`));
      it("negative", () => assertStringify(-1, `-1`));
      it("decimal", () => assertStringify(0.1, `0.1`));
      it("negative decimal", () => assertStringify(-0.1, `-0.1`));
      it("NaN", () => assertStringify(NaN, `NaN`));
      it("Infinity", () => assertStringify(Infinity, `Infinity`));
      it("negative Infinity", () => assertStringify(-Infinity, `-Infinity`));
    });

    describe("bigint", () => {
      it("zero", () => assertStringify(BigInt(0), `0n`));
      it("positive", () => assertStringify(BigInt(1), `1n`));
      it("negative", () => assertStringify(BigInt(-1), `-1n`));
      it("max safe integer", () =>
        assertStringify(
          BigInt(Number.MAX_SAFE_INTEGER),
          `${Number.MAX_SAFE_INTEGER}n`,
        ));
    });
  });

  describe("symbol", () => {
    it("unknown", () => assertStringify({ s: Symbol() }, `{s:Symbol()}`));
    it("unknown duplicated", () => {
      const a = Symbol();
      const b = Symbol();
      assertStringify(
        { a: [a, a], b: [b, b] },
        `{a:[_.a=Symbol(),_.a],b:[_.b=Symbol(),_.b]}`,
      );
    });
    it("for", () => assertStringify(Symbol.for("test"), `Symbol.for("test")`));
    it("iterator", () => assertStringify(Symbol.iterator, `Symbol.iterator`));
    it("asyncIterator", () =>
      assertStringify(Symbol.asyncIterator, `Symbol.asyncIterator`));
    it("hasInstance", () =>
      assertStringify(Symbol.hasInstance, `Symbol.hasInstance`));
    it("isConcatSpreadable", () =>
      assertStringify(Symbol.isConcatSpreadable, `Symbol.isConcatSpreadable`));
    it("match", () => assertStringify(Symbol.match, `Symbol.match`));
    it("matchAll", () => assertStringify(Symbol.matchAll, `Symbol.matchAll`));
    it("replace", () => assertStringify(Symbol.replace, `Symbol.replace`));
    it("search", () => assertStringify(Symbol.search, `Symbol.search`));
    it("species", () => assertStringify(Symbol.species, `Symbol.species`));
    it("split", () => assertStringify(Symbol.split, `Symbol.split`));
    it("toPrimitive", () =>
      assertStringify(Symbol.toPrimitive, `Symbol.toPrimitive`));
    it("toStringTag", () =>
      assertStringify(Symbol.toStringTag, `Symbol.toStringTag`));
    it("unscopables", () =>
      assertStringify(Symbol.unscopables, `Symbol.unscopables`));
  });

  describe("weakmap", () => {
    it("empty", () => assertStringify(new WeakMap(), `new WeakMap`));
    it("values ignored", () =>
      assertStringify(new WeakMap([[{}, 1]]), `new WeakMap`));
  });

  describe("weakset", () => {
    it("empty", () => assertStringify(new WeakSet(), `new WeakSet`));
    it("values ignored", () =>
      assertStringify(new WeakSet([{}]), `new WeakSet`));
  });

  describe("date", () => {
    it("epoch", () => assertStringify(new Date(0), `new Date(0)`));
    it("now", () => {
      const date = new Date();
      assertStringify(date, `new Date(${+date})`);
    });
  });

  describe("map", () => {
    it("empty", () => assertStringify(new Map(), `new Map`));
    it("nested", () =>
      assertStringify(new Map([[1, new Map()]]), `new Map(_.a=[[1,new Map]])`));
    it("circular key", () => {
      const map = new Map();
      map.set(map, 1);
      assertStringify(
        map,
        `((m,a)=>(a[0][0]=m,a.forEach(i=>m.set(i[0],i[1])),m))(new Map,_.a=[[$,1]])`,
      );
    });
    it("circular value", () => {
      const map = new Map();
      map.set(1, map);
      assertStringify(
        map,
        `((m,a)=>(a[0][1]=m,a.forEach(i=>m.set(i[0],i[1])),m))(new Map,_.a=[[1]])`,
      );
    });
    it("circular key and value", () => {
      const map = new Map();
      map.set(map, map);
      assertStringify(
        map,
        `((m,a)=>(a[0][0]=a[0][1]=m,a.forEach(i=>m.set(i[0],i[1])),m))(new Map,_.a=[[]])`,
      );
    });
    it("circular mixed", () => {
      const map = new Map<unknown, unknown>([[1, 2]]);
      map.set(map, map);
      map.set(3, 4);
      assertStringify(
        map,
        `((m,a)=>(a[1][0]=a[1][1]=m,a.forEach(i=>m.set(i[0],i[1])),m))(new Map,_.a=[[1,2],[],[3,4]])`,
      );
    });
    it("circular nested", () => {
      const map = new Map<unknown, unknown>([[1, 2]]);
      map.set(3, { nested: map });

      assertStringify(
        map,
        `_.b=new Map(_.a=[[1,2],[3,_.c={}]]),_.c.nested=_.b`,
      );
    });

    it("large circular key", () => {
      const map = createPaddedMap();
      map.set(map, 1);
      assertStringify(
        map,
        `(a=>a.reduce((m,v,i)=>i%2?m:m.set(v,a[i+1]),a[50]=new Map))(_.a=["0",0,"1",1,"2",2,"3",3,"4",4,"5",5,"6",6,"7",7,"8",8,"9",9,"a",10,"b",11,"c",12,"d",13,"e",14,"f",15,"g",16,"h",17,"i",18,"j",19,"k",20,"l",21,"m",22,"n",23,"o",24,0,1])`,
      );
    });
    it("large circular value", () => {
      const map = createPaddedMap();
      map.set(1, map);
      assertStringify(
        map,
        `(a=>a.reduce((m,v,i)=>i%2?m:m.set(v,a[i+1]),a[51]=new Map))(_.a=["0",0,"1",1,"2",2,"3",3,"4",4,"5",5,"6",6,"7",7,"8",8,"9",9,"a",10,"b",11,"c",12,"d",13,"e",14,"f",15,"g",16,"h",17,"i",18,"j",19,"k",20,"l",21,"m",22,"n",23,"o",24,1,0])`,
      );
    });
    it("large circular key and value", () => {
      const map = createPaddedMap();
      map.set(map, map);
      assertStringify(
        map,
        `(a=>a.reduce((m,v,i)=>i%2?m:m.set(v,a[i+1]),a[50]=a[51]=new Map))(_.a=["0",0,"1",1,"2",2,"3",3,"4",4,"5",5,"6",6,"7",7,"8",8,"9",9,"a",10,"b",11,"c",12,"d",13,"e",14,"f",15,"g",16,"h",17,"i",18,"j",19,"k",20,"l",21,"m",22,"n",23,"o",24,0,0])`,
      );
    });
    it("large circular mixed", () => {
      const map = createPaddedMap();
      map.set(map, map);
      map.set(3, 4);
      assertStringify(
        map,
        `(a=>a.reduce((m,v,i)=>i%2?m:m.set(v,a[i+1]),a[50]=a[51]=new Map))(_.a=["0",0,"1",1,"2",2,"3",3,"4",4,"5",5,"6",6,"7",7,"8",8,"9",9,"a",10,"b",11,"c",12,"d",13,"e",14,"f",15,"g",16,"h",17,"i",18,"j",19,"k",20,"l",21,"m",22,"n",23,"o",24,0,0,3,4])`,
      );
    });
    it("large circular nested", () => {
      const map = createPaddedMap();
      map.set(3, { nested: map });

      assertStringify(
        map,
        `_.b=(a=>a.reduce((m,v,i)=>i%2?m:m.set(v,a[i+1]),new Map))(_.a=["0",0,"1",1,"2",2,"3",3,"4",4,"5",5,"6",6,"7",7,"8",8,"9",9,"a",10,"b",11,"c",12,"d",13,"e",14,"f",15,"g",16,"h",17,"i",18,"j",19,"k",20,"l",21,"m",22,"n",23,"o",24,3,_.c={}]),_.c.nested=_.b`,
      );
    });

    it("shares a string without giving the entries an id", () => {
      const label = "Northumberland";
      assertStringify(
        new Map([[label, label]]),
        `new Map([[_.a="Northumberland",_.a]])`,
      );
    });
    it("gives an id to a map holding a symbol key", () =>
      assertStringify(
        new Map([[Symbol.for("s"), 1]]),
        `new Map(_.a=[[Symbol.for("s"),1]])`,
      ));

    it("gives an id to a map holding a registered function", () => {
      const mapFn = register("mapFn", function mapFn() {});
      const map = new Map<unknown, unknown>([[1, mapFn]]);
      assertStringify(map, `new Map(_.a=[[1,_._.mapFn]])`, { _: { mapFn } });
    });

    it("dedupe value and keys across flushes", () => {
      const serializer = assertSerializer();
      const objA = { a: 1 };
      const objB = { b: 2 };
      const map = new Map<unknown, unknown>([[objA, objB]]);

      serializer.assertStringify(map, `new Map(_.a=[[{a:1},{b:2}]])`);
      serializer.assertStringify({ c: objA }, `{c:_.a[0][0]}`);
      serializer.assertStringify({ d: objB }, `{d:_.a[0][1]}`);
      serializer.assertStringify(
        { e: map, f: objA, g: objB },
        `{e:_(1).value,f:_.b=_.a[0][0],g:_.c=_.a[0][1]}`,
      );
    });
  });

  describe("set", () => {
    it("empty", () => assertStringify(new Set(), `new Set`));
    it("nested", () =>
      assertStringify(new Set([new Set(), 1]), `new Set(_.a=[new Set,1])`));
    it("circular", () => {
      const set = new Set();
      set.add(set);
      assertStringify(
        set,
        `((s,i)=>(i[0]=s,i.forEach(i=>s.add(i)),s))(new Set,_.a=[0])`,
      );
    });
    it("circular nested", () => {
      const set = new Set<unknown>([1]);
      set.add({ nested: set });

      assertStringify(set, `_.b=new Set(_.a=[1,_.c={}]),_.c.nested=_.b`);
    });
    it("reuses a deferred call argument in a later flush", () => {
      const serializer = assertSerializer();
      const inner = { name: "inner" };
      const root = {} as Record<string, unknown>;
      root.k0 = new Set([40, root, inner]);
      serializer.assertStringify(
        root,
        `_.b={k0:_.a=new Set([40])},_.a.add(_.b),_.a.add(_.c={name:"inner"})`,
      );
      serializer.assertStringify({ again: inner }, `{again:_.c}`);
    });

    it("dedupe values across flushes", () => {
      const serializer = assertSerializer();
      const objA = { a: 1 };
      const objB = { b: 2 };
      const set = new Set<unknown>([objA, objB]);
      serializer.assertStringify(set, `new Set(_.a=[{a:1},{b:2}])`);
      serializer.assertStringify({ c: objA }, `{c:_.a[0]}`);
      serializer.assertStringify({ d: objB }, `{d:_.a[1]}`);
      serializer.assertStringify(
        { e: set, f: objA, g: objB },
        `{e:_(1).value,f:_.b=_.a[0],g:_.c=_.a[1]}`,
      );
    });
  });

  // A member that references an ancestor (not the container itself) cannot be
  // built into the constructor, so it is inserted afterwards.
  describe("collection members referencing an ancestor", () => {
    it("Set holds an ancestor", () => {
      const parent: any = { name: "p" };
      parent.set = new Set([parent]);
      const rt = deserialize(parent);
      assert.equal(rt.set.size, 1);
      assert.ok(rt.set.has(rt));
    });

    it("Map value is an ancestor", () => {
      const parent: any = { name: "p" };
      parent.map = new Map<unknown, unknown>([["self", parent]]);
      const rt = deserialize(parent);
      assert.equal(rt.map.get("self"), rt);
    });

    it("Map key is an ancestor", () => {
      const parent: any = { name: "p" };
      parent.map = new Map<unknown, unknown>([[parent, "self"]]);
      const rt = deserialize(parent);
      assert.equal(rt.map.get(rt), "self");
    });

    it("undirected graph back-edge survives", () => {
      const a: any = { id: "a", adj: new Set() };
      const b: any = { id: "b", adj: new Set() };
      a.adj.add(b);
      b.adj.add(a);
      const rt = deserialize(a);
      const rtB = [...rt.adj][0];
      assert.equal(rtB.id, "b");
      assert.ok(rtB.adj.has(rt));
    });

    it("keeps non-ancestor members inline", () => {
      const child = { name: "c" };
      const parent: any = { name: "p", set: new Set([child]) };
      const rt = deserialize(parent);
      assert.equal(rt.set.size, 1);
      assert.equal([...rt.set][0].name, "c");
    });

    it("preserves Set insertion order around a deferred member", () => {
      const root: any = {};
      root.set = new Set(["before", root, "after"]);
      const rt = deserialize(root);
      assert.deepEqual(
        [...rt.set].map((x) => (x === rt ? "root" : x)),
        ["before", "root", "after"],
      );
    });

    it("preserves Map key order around a deferred entry", () => {
      const root: any = {};
      root.map = new Map<unknown, unknown>([
        ["a", 1],
        [root, 2],
        ["b", 3],
      ]);
      const rt = deserialize(root);
      assert.deepEqual(
        [...rt.map.keys()].map((k) => (k === rt ? "root" : k)),
        ["a", "root", "b"],
      );
    });

    it("large Map value is an ancestor", () => {
      const parent: any = { name: "p" };
      parent.map = createPaddedMap();
      parent.map.set("self", parent);
      const rt = deserialize(parent);
      assert.equal(rt.map.size, 26);
      assert.equal(rt.map.get("self"), rt);
    });

    it("large Map key is an ancestor", () => {
      const parent: any = { name: "p" };
      parent.map = createPaddedMap();
      parent.map.set(parent, "self");
      const rt = deserialize(parent);
      assert.equal(rt.map.size, 26);
      assert.equal(rt.map.get(rt), "self");
    });

    it("preserves large Map key order around a deferred entry", () => {
      const parent: any = { name: "p" };
      parent.map = createPaddedMap();
      parent.map.set(parent, "self");
      parent.map.set("after", 1);
      const rt = deserialize(parent);
      const keys = [...rt.map.keys()];
      assert.deepEqual(
        keys.slice(-2).map((k: unknown) => (k === rt ? "parent" : k)),
        ["parent", "after"],
      );
    });

    it("defers a Map entry whose value is undefined", () => {
      const parent: any = {};
      parent.map = new Map([[parent, undefined]]);
      const rt = deserialize(parent);
      assert.equal(rt.map.size, 1);
      assert.equal(rt.map.has(rt), true);
      assert.equal(rt.map.get(rt), undefined);
    });

    it("writes a Map's members only from the first deferred one on", () => {
      const root: any = {};
      root.small = new Map<unknown, unknown>([
        ["a", 1],
        [root, 2],
        ["b", 3],
      ]);
      root.large = createPaddedMap();
      root.large.set(root, 25);
      root.large.set("after", 26);
      assertStringify(
        root,
        `_.c={small:_.a=new Map([["a",1]]),large:_.b=(a=>a.reduce((m,v,i)=>i%2?m:m.set(v,a[i+1]),new Map))(["0",0,"1",1,"2",2,"3",3,"4",4,"5",5,"6",6,"7",7,"8",8,"9",9,"a",10,"b",11,"c",12,"d",13,"e",14,"f",15,"g",16,"h",17,"i",18,"j",19,"k",20,"l",21,"m",22,"n",23,"o",24])},_.a.set(_.c,2),_.a.set("b",3),_.b.set(_.c,25),_.b.set("after",26)`,
      );
    });

    it("writes a large Map whose first entry defers as `new Map`", () => {
      const root: any = {};
      root.map = new Map<unknown, unknown>([
        ["self", root],
        ...createPaddedMap(),
      ]);
      assertStringify(
        root,
        `_.b={map:_.a=new Map},_.a.set("self",_.b),_.a.set("0",0),_.a.set("1",1),_.a.set("2",2),_.a.set("3",3),_.a.set("4",4),_.a.set("5",5),_.a.set("6",6),_.a.set("7",7),_.a.set("8",8),_.a.set("9",9),_.a.set("a",10),_.a.set("b",11),_.a.set("c",12),_.a.set("d",13),_.a.set("e",14),_.a.set("f",15),_.a.set("g",16),_.a.set("h",17),_.a.set("i",18),_.a.set("j",19),_.a.set("k",20),_.a.set("l",21),_.a.set("m",22),_.a.set("n",23),_.a.set("o",24)`,
      );
    });

    it("writes a flush's cycle assignments before its deferred members", () => {
      const root: any = {};
      root.set = new Set([root]);
      root.child = { root };
      assertStringify(
        root,
        `_.b={set:_.a=new Set,child:_.c={}},_.c.root=_.b,_.a.add(_.b)`,
      );
    });

    it("leaves trailing undefined args off a deferred call", () => {
      const root: any = {};
      root.set = new Set([root, undefined]);
      root.map = new Map<unknown, unknown>([
        [root, undefined],
        [undefined, root],
      ]);
      root.noArgs = new Map<unknown, unknown>([
        [root, root],
        [undefined, undefined],
      ]);
      const scopes = assertStringifyScopes(
        [[1, {}, { root }]],
        `(_,$)=>(_([1,{root:_.d={set:_.a=new Set,map:_.b=new Map,noArgs:_.c=new Map}}]),_.a.add(_.d),_.a.add(),_.b.set(_.d),_.b.set($,_.d),_.c.set(_.d,_.d),_.c.set(),0)`,
      );
      const rt = scopes.get(1)!.root as any;
      assert.deepEqual([...rt.set], [rt, undefined]);
      assert.deepEqual(
        [...rt.map],
        [
          [rt, undefined],
          [undefined, rt],
        ],
      );
      assert.deepEqual(
        [...rt.noArgs],
        [
          [rt, rt],
          [undefined, undefined],
        ],
      );
    });

    it("aborts on an unserializable member that follows a deferred one", () => {
      const { boundary, aborted } = abortingBoundary();
      const parent: any = {};
      parent.set = new Set([parent, function unserializable() {}]);
      stringifyScopes(new SerializerState(), [[1, {}, parent]], boundary);
      assert.equal(aborted.length, 1);
      assert.match(
        String(aborted[0]),
        /Unable to serialize \(reading set\[1\]\)/,
      );
    });

    it("inserts a scope member that follows a deferred one", () => {
      const scope = { [K_SCOPE_ID]: 1, value: 1 };
      const parent: any = {};
      parent.set = new Set([parent, scope]);
      const scopes = assertStringifyScopes(
        [
          [1, scope, { value: 1 }],
          [2, {}, { parent }],
        ],
        `_=>(_([1,{value:1},{parent:_.b={set:_.a=new Set}}]),_.a.add(_.b),_.a.add(_(1)),0)`,
      );
      assert.ok((scopes.get(2)!.parent as any).set.has(scopes.get(1)));
    });

    it("serializes a nested circular found inside a deferred insert arg", () => {
      const root: any = {};
      const child: any = {};
      child.self = child;
      root.map = new Map([[root, child]]);
      const rt = deserialize(root);
      const rtChild = rt.map.get(rt);
      assert.equal(rtChild.self, rtChild);
    });
  });

  describe("repeat references to a value with a pending cycle assignment", () => {
    it("keeps a Map entry inline", () => {
      const a: any = { id: 1 };
      const b: any = { id: 2 };
      a.next = b;
      b.prev = a;
      const rt = deserialize({
        current: a,
        byId: new Map([
          [1, a],
          [2, b],
        ]),
      });
      assert.equal(rt.byId.get(1), rt.current);
      assert.equal(rt.byId.get(2), rt.current.next);
      assert.equal(rt.current.next.prev, rt.current);
    });

    it("keeps a Set member inline", () => {
      const a: any = { id: 1 };
      const b: any = { id: 2 };
      a.next = b;
      b.prev = a;
      const rt = deserialize({ current: a, all: new Set([a, b]) });
      assert.ok(rt.all.has(rt.current));
      assert.ok(rt.all.has(rt.current.next));
    });

    it("keeps a generator return inline", () => {
      const x: any = {};
      x.self = x;
      const gen = (function* () {
        yield 1;
        return x;
      })();
      const rt = deserialize({ x, gen });
      const iter = rt.gen as Generator;
      assert.deepEqual(iter.next(), { value: 1, done: false });
      assert.deepEqual(iter.next(), { value: rt.x, done: true });
      assert.equal(rt.x.self, rt.x);
    });
  });

  describe("object", () => {
    it("empty", () => assertStringify({}, `{}`));
    it("nested", () => assertStringify({ a: { b: 1 } }, `{a:{b:1}}`));
    it("dashed-keys", () => assertStringify({ "a-b": 1 }, `{"a-b":1}`));
    it("invalid-keys", () =>
      assertStringify({ "0": 1, "a:": 2, "[": 3 }, `{0:1,"a:":2,"[":3}`));
    // Bare numeric keys are canonicalized through ToString(ToNumber(...)):
    // `{9007199254740993:1}` would resume with key "9007199254740992".
    it("numeric keys beyond 2**53", () =>
      assertStringify(
        { "9007199254740991": 1, "9007199254740993": 2, "1e+21": 3 },
        `{9007199254740991:1,"9007199254740993":2,"1e+21":3}`,
      ));
    it("numeric key accessor beyond 2**53 across flushes", () => {
      const serializer = assertSerializer();
      const nested = { b: 1 };
      serializer.assertStringify(
        { "9007199254740993": nested },
        `{"9007199254740993":{b:1}}`,
      );
      serializer.assertStringify(
        { c: nested },
        `{c:_(1).value["9007199254740993"]}`,
      );
    });
    // An own `__proto__` data property (e.g. from `JSON.parse`) must serialize
    // as a computed key so it round-trips as a normal property rather than
    // mutating the prototype (`assertStringify` also deserializes + compares).
    it("__proto__ key", () =>
      assertStringify(
        JSON.parse('{"__proto__":{"x":1}}'),
        `{["__proto__"]:{x:1}}`,
      ));
    it("empty key", () => assertStringify({ "": 1 }, `{"":1}`));
    // Bare only for a canonical array index, so a leading zero stays quoted.
    it("leading-zero numeric key", () =>
      assertStringify({ "01": 1 }, `{"01":1}`));
    it("circular", () => {
      const obj: any = { a: 1 };
      obj.obj = obj;
      assertStringify(obj, `_.a={a:1},_.a.obj=_.a`);
    });
    it("circular nested", () => {
      const obj: any = { a: 1 };
      obj.b = { nested: obj };
      assertStringify(obj, `_.a={a:1,b:_.b={}},_.b.nested=_.a`);
    });
    it("circular object", () => {
      const parent = {
        name: "parent",
      } as any;

      const child = {
        parent,
      };

      parent.firstChild = child;
      parent.children = [child];

      assertStringify(
        { parent },
        `{parent:_.a={name:"parent",firstChild:_.b={},children:[_.b]}},_.b.parent=_.a`,
      );
    });
    it("circular object combined assignments", () => {
      const parent = {
        name: "parent",
      } as any;

      const child = {
        parentA: parent,
        parentB: parent,
        "parent-c": parent,
      };

      parent.children = [child];

      assertStringify(
        { parent },
        `{parent:_.a={name:"parent",children:[_.b={}]}},_.b.parentA=_.b.parentB=_.b["parent-c"]=_.a`,
      );
    });

    it("circular assignments > 100 (deopt for chrome :crying-emoji:)", () => {
      const parent = {
        name: "parent",
        children: [],
      } as any;

      for (let i = 0; i < 101; i++) {
        parent.children.push({
          parent,
        });
      }

      assertStringify(
        { parent },
        `{parent:_.a={name:"parent",children:[_.b={},_.c={},_.d={},_.e={},_.f={},_.g={},_.h={},_.i={},_.j={},_.k={},_.l={},_.m={},_.n={},_.o={},_.p={},_.q={},_.r={},_.s={},_.t={},_.u={},_.v={},_.w={},_.x={},_.y={},_.z={},_.A={},_.B={},_.C={},_.D={},_.E={},_.F={},_.G={},_.H={},_.I={},_.J={},_.K={},_.L={},_.M={},_.N={},_.O={},_.P={},_.Q={},_.R={},_.S={},_.T={},_.U={},_.V={},_.W={},_.X={},_.Y={},_.Z={},_.$={},_.ab={},_.bb={},_.cb={},_.db={},_.eb={},_.fb={},_.gb={},_.hb={},_.ib={},_.jb={},_.kb={},_.lb={},_.mb={},_.nb={},_.ob={},_.pb={},_.qb={},_.rb={},_.sb={},_.tb={},_.ub={},_.vb={},_.wb={},_.xb={},_.yb={},_.zb={},_.Ab={},_.Bb={},_.Cb={},_.Db={},_.Eb={},_.Fb={},_.Gb={},_.Hb={},_.Ib={},_.Jb={},_.Kb={},_.Lb={},_.Mb={},_.Nb={},_.Ob={},_.Pb={},_.Qb={},_.Rb={},_.Sb={},_.Tb={},_.Ub={},_.Vb={},_.Wb={}]}},($=>(_.b.parent=$,_.c.parent=$,_.d.parent=$,_.e.parent=$,_.f.parent=$,_.g.parent=$,_.h.parent=$,_.i.parent=$,_.j.parent=$,_.k.parent=$,_.l.parent=$,_.m.parent=$,_.n.parent=$,_.o.parent=$,_.p.parent=$,_.q.parent=$,_.r.parent=$,_.s.parent=$,_.t.parent=$,_.u.parent=$,_.v.parent=$,_.w.parent=$,_.x.parent=$,_.y.parent=$,_.z.parent=$,_.A.parent=$,_.B.parent=$,_.C.parent=$,_.D.parent=$,_.E.parent=$,_.F.parent=$,_.G.parent=$,_.H.parent=$,_.I.parent=$,_.J.parent=$,_.K.parent=$,_.L.parent=$,_.M.parent=$,_.N.parent=$,_.O.parent=$,_.P.parent=$,_.Q.parent=$,_.R.parent=$,_.S.parent=$,_.T.parent=$,_.U.parent=$,_.V.parent=$,_.W.parent=$,_.X.parent=$,_.Y.parent=$,_.Z.parent=$,_.$.parent=$,_.ab.parent=$,_.bb.parent=$,_.cb.parent=$,_.db.parent=$,_.eb.parent=$,_.fb.parent=$,_.gb.parent=$,_.hb.parent=$,_.ib.parent=$,_.jb.parent=$,_.kb.parent=$,_.lb.parent=$,_.mb.parent=$,_.nb.parent=$,_.ob.parent=$,_.pb.parent=$,_.qb.parent=$,_.rb.parent=$,_.sb.parent=$,_.tb.parent=$,_.ub.parent=$,_.vb.parent=$,_.wb.parent=$,_.xb.parent=$,_.yb.parent=$,_.zb.parent=$,_.Ab.parent=$,_.Bb.parent=$,_.Cb.parent=$,_.Db.parent=$,_.Eb.parent=$,_.Fb.parent=$,_.Gb.parent=$,_.Hb.parent=$,_.Ib.parent=$,_.Jb.parent=$,_.Kb.parent=$,_.Lb.parent=$,_.Mb.parent=$,_.Nb.parent=$,_.Ob.parent=$,_.Pb.parent=$,_.Qb.parent=$,_.Rb.parent=$,_.Sb.parent=$,_.Tb.parent=$,_.Ub.parent=$,_.Vb.parent=$,_.Wb.parent=$))(_.a)`,
      );
    });

    it("known objects", () => {
      assertStringify(
        [console, Math, JSON, globalThis],
        `[console,Math,JSON,globalThis]`,
      );
    });
  });

  describe("array", () => {
    it("empty", () => assertStringify([], `[]`));
    it("nested", () => assertStringify([1, [2]], `[1,[2]]`));
    // eslint-disable-next-line no-sparse-arrays
    it("sparse", () => assertStringify([, 1, 2], `[$,1,2]`));
    it("undefined", () => assertStringify([undefined, 1, 2], `[$,1,2]`));
    it("circular", () => {
      const arr: any = [1];
      arr.push(arr);
      assertStringify(arr, `_.a=[1,],_.a[1]=_.a`);
    });
    it("circular nested", () => {
      const arr: any = [1];
      arr.push({ nested: arr });
      assertStringify(arr, `_.a=[1,_.b={}],_.b.nested=_.a`);
    });
    it("circular combined assignments", () => {
      const a: any = [];
      const b: any = [a, 1, a];
      a.push(b);
      a.push(2);
      a.push(b);

      assertStringify(a, `_.a=[_.b=[,1,],2,_.b],_.b[0]=_.b[2]=_.a`);
    });

    it("circular with empty", () => {
      const a: any = [];
      const b: any = [a, 1, a];
      a.push(b);
      a.push(2);
      a.push(undefined);

      assertStringify(a, `_.a=[_.b=[,1,],2,$],_.b[0]=_.b[2]=_.a`);
    });
  });

  describe("null prototype", () => {
    it("empty", () => {
      const obj = Object.create(null);
      assertStringify(obj, `{__proto__:null}`);
    });

    it("nested", () => {
      const obj = Object.create(null);
      obj.a = Object.create(null);
      obj.a.b = 1;
      assertStringify(obj, `{a:{b:1,__proto__:null},__proto__:null}`);
    });
  });

  describe("misc", () => {
    it("nested", () =>
      assertStringify(
        {
          array: [
            {
              a: 1,
              b: ["c"],
            },
            2,
          ],
        },
        `{array:[{a:1,b:["c"]},2]}`,
      ));

    it("shared", () => {
      const registered = new Date(0);
      const pattern = /test/;
      const child = { name: "Henry" };
      const children = [child];

      const mother = {
        name: "Jane",
        registered,
        pattern,
        firstChild: child,
        children,
      };

      const father = {
        name: "Frank",
        registered,
        pattern,
        firstChild: child,
        children,
      };

      assertStringify(
        {
          mother,
          father,
        },
        `{mother:{name:"Jane",registered:_.b=new Date(0),pattern:_.c=/test/,firstChild:_.a={name:"Henry"},children:_.d=[_.a]},father:{name:"Frank",registered:_.b,pattern:_.c,firstChild:_.a,children:_.d}}`,
      );
    });

    it("unsupported constructor", () => {
      class Thing {}
      assertStringify({ thing: new Thing() }, `{}`);
    });

    it("unsupported prototype", () => {
      const obj = Object.create({ x: 1 });
      obj.y = 2;
      assertStringify(obj, `{y:2}`);
    });

    it("unsupported prototype with nested", () => {
      const obj = Object.create({ x: 1 });
      obj.y = { z: 2 };
      assertStringify(obj, `{y:{z:2}}`);
    });

    describe("own constructor property", () => {
      it("plain object", () =>
        assertStringify({ constructor: 1, x: 2 }, `{constructor:1,x:2}`));
      it("known function value", () =>
        assertStringify({ constructor: Date, x: 2 }, `{constructor:Date,x:2}`));
      it("parsed JSON", () =>
        assertStringify(
          JSON.parse('{"constructor":{"x":1}}'),
          `{constructor:{x:1}}`,
        ));
      it("array", () => {
        const arr: any = [1, 2];
        arr.constructor = Map;
        assertStringify(arr, `[1,2]`);
      });
      it("error", () =>
        assertStringify(
          Object.assign(new Error("x"), parsedConstructor()),
          `new Error("x")`,
        ));
      it("typed array", () =>
        assertStringify(
          Object.assign(new Uint8Array([1, 2]), parsedConstructor()),
          `new Uint8Array([1,2])`,
        ));
      it("typed array view", () =>
        assertStringify(
          Object.assign(
            new Uint8Array(new ArrayBuffer(4), 1, 2),
            parsedConstructor(),
          ),
          `new Uint8Array(new ArrayBuffer(4),1,2)`,
        ));

      function parsedConstructor() {
        return JSON.parse('{"constructor":{"name":"(alert(1),Error)"}}');
      }
    });

    it("Symbol.iterator inline", () => {
      const obj = {
        x: 1,
        *[Symbol.iterator]() {
          yield 1;
          yield 2;
          yield 3;
        },
      };

      assertStringify(
        obj,
        `{x:1,*[(_.a=[1,2,3],Symbol.iterator)](){yield*_.a}}`,
      );
    });

    it("Symbol.iterator circular", () => {
      const obj = {
        x: 1,
        *[Symbol.iterator]() {
          yield 1;
          yield 2;
          yield obj;
        },
      };

      assertStringify(
        obj,
        `_.b={x:1,*[(_.a=[1,2,],Symbol.iterator)](){yield*_.a}},_.a[2]=_.b`,
      );
    });

    it("Symbol.iterator yields self", () => {
      const obj = {
        x: 1,
        *[Symbol.iterator]() {
          yield obj;
        },
      };

      assertStringify(obj, `{x:1,*[Symbol.iterator](){yield this}}`);
    });

    it("Symbol.iterator yields self then rest", () => {
      // The attr tag shape: yields itself first, then any repeated tags.
      const obj = {
        x: 1,
        *[Symbol.iterator]() {
          yield obj;
          yield { y: 2 };
        },
      };

      assertStringify(
        obj,
        `{x:1,*[(_.a=[{y:2}],Symbol.iterator)](){yield this;yield*_.a}}`,
      );
    });

    it("Symbol.iterator single item", () => {
      const obj = {
        x: 1,
        *[Symbol.iterator]() {
          yield { y: 2 };
        },
      };

      assertStringify(
        obj,
        `{x:1,*[(_.a=[{y:2}],Symbol.iterator)](){yield*_.a}}`,
      );
    });

    it("Symbol.iterator registered", () => {
      // Attribute tags share one iterator reference, so a registered iterator
      // serializes by value like any other: the items are materialized.
      function* iterate() {
        yield 1;
        yield 2;
        yield 3;
      }

      register("iterate", iterate);

      assertStringify(
        { y: 2, [Symbol.iterator]: iterate },
        `{y:2,*[(_.a=[1,2,3],Symbol.iterator)](){yield*_.a}}`,
      );
    });
  });

  describe("typed arrays", () => {
    it("ArrayBuffer", () =>
      assertStringify(new ArrayBuffer(32), `new ArrayBuffer(32)`));
    it("Empty ArrayBuffer", () =>
      assertStringify(new ArrayBuffer(0), `new ArrayBuffer`));
    it("Uint8Array empty", () =>
      assertStringify(new Uint8Array(), `new Uint8Array`));
    it("Uint8Array", () =>
      assertStringify(new Uint8Array([1, 2, 3]), `new Uint8Array([1,2,3])`));
    it("Uint8ClampedArray", () =>
      assertStringify(
        new Uint8ClampedArray([1, 2, 3]),
        `new Uint8ClampedArray([1,2,3])`,
      ));
    it("Uint16Array", () =>
      assertStringify(new Uint16Array([1, 2, 3]), `new Uint16Array([1,2,3])`));
    it("Uint32Array", () =>
      assertStringify(new Uint32Array([1, 2, 3]), `new Uint32Array([1,2,3])`));
    it("Int8Array", () =>
      assertStringify(new Int8Array([1, 2, 3]), `new Int8Array([1,2,3])`));
    it("Int16Array", () =>
      assertStringify(new Int16Array([1, 2, 3]), `new Int16Array([1,2,3])`));
    it("Int32Array", () =>
      assertStringify(new Int32Array([1, 2, 3]), `new Int32Array([1,2,3])`));
    it("Float32Array", () =>
      assertStringify(
        new Float32Array([1, 2, 3]),
        `new Float32Array([1,2,3])`,
      ));
    it("Float64Array", () =>
      assertStringify(
        new Float64Array([1, 2, 3]),
        `new Float64Array([1,2,3])`,
      ));

    it("shared buffer, multiple views", () => {
      const buffer = new ArrayBuffer(32);
      const view1 = new Uint8Array(buffer);
      const view2 = new Uint16Array(buffer);
      const view3 = new Uint32Array(buffer);

      assertStringify(
        { view1, view2, view3 },
        `{view1:_.a=new Uint8Array(32),view2:new Uint16Array(_.b=_.a.buffer),view3:new Uint32Array(_.b)}`,
      );
    });

    it("shared buffer with content, multiple views", () => {
      const buffer = new ArrayBuffer(32);
      const view1 = new Uint8Array(buffer);
      const view2 = new Uint16Array(buffer);
      const view3 = new Uint32Array(buffer);

      view1[0] = 1;
      view2[1] = 2;
      view3[2] = 3;

      assertStringify(
        { view1, view2, view3 },
        `{view1:_.a=new Uint8Array([1,0,2,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),view2:new Uint16Array(_.b=_.a.buffer),view3:new Uint32Array(_.b)}`,
      );
    });

    it("shared buffer with content, multiple views, buffer first", () => {
      const buffer = new ArrayBuffer(32);
      const view1 = new Uint8Array(buffer);
      const view2 = new Uint16Array(buffer);
      const view3 = new Uint32Array(buffer);

      view1[0] = 1;
      view2[1] = 2;
      view3[2] = 3;

      assertStringify(
        { buffer, view1, view2, view3 },
        `{buffer:_.a=new Int8Array([1,0,2,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]).buffer,view1:new Uint8Array(_.a),view2:new Uint16Array(_.a),view3:new Uint32Array(_.a)}`,
      );
    });

    it("shared buffer with content, multiple views, buffer last", () => {
      const buffer = new ArrayBuffer(32);
      const view1 = new Uint8Array(buffer);
      const view2 = new Uint16Array(buffer);
      const view3 = new Uint32Array(buffer);

      view1[0] = 1;
      view2[1] = 2;
      view3[2] = 3;

      assertStringify(
        { view1, view2, view3, buffer },
        `{view1:_.a=new Uint8Array([1,0,2,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),view2:new Uint16Array(_.b=_.a.buffer),view3:new Uint32Array(_.b),buffer:_.b}`,
      );
    });

    it("shared empty array buffer, multiple views", () => {
      const buffer = new ArrayBuffer(0);
      const view1 = new Uint8Array(buffer);
      const view2 = new Uint16Array(buffer);
      const view3 = new Uint32Array(buffer);

      assertStringify(
        { view1, view2, view3 },
        `{view1:_.a=new Uint8Array,view2:new Uint16Array(_.b=_.a.buffer),view3:new Uint32Array(_.b)}`,
      );
    });

    it("with byte offset", () => {
      const buffer = new ArrayBuffer(32);
      const view1 = new Uint8Array(buffer, 8);
      const view2 = new Uint16Array(buffer, 8);
      const view3 = new Uint32Array(buffer, 8);

      assertStringify(
        { view1, view2, view3 },
        `{view1:new Uint8Array(_.a=new ArrayBuffer(32),8),view2:new Uint16Array(_.a,8),view3:new Uint32Array(_.a,8)}`,
      );
    });

    it("with byte offset and data", () => {
      const buffer = new ArrayBuffer(32);
      const view1 = new Uint8Array(buffer, 8);
      const view2 = new Uint16Array(buffer, 8);
      const view3 = new Uint32Array(buffer, 8);

      view1[0] = 1;
      view2[1] = 2;
      view3[2] = 3;

      assertStringify(
        { view1, view2, view3 },
        `{view1:new Uint8Array(_.a=new Int8Array([0,0,0,0,0,0,0,0,1,0,2,0,0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]).buffer,8),view2:new Uint16Array(_.a,8),view3:new Uint32Array(_.a,8)}`,
      );
    });

    it("partial view with byte offset and length", () => {
      const buffer = new ArrayBuffer(16);
      const view = new Int32Array(buffer, 4, 2);
      view[0] = 7;
      view[1] = 9;

      const [result] = assertSerializer().assertStringify(
        view,
        `new Int32Array(new Int8Array([0,0,0,0,7,0,0,0,9,0,0,0,0,0,0,0]).buffer,4,2)`,
      ) as [Int32Array];
      assert.equal(result.length, 2);
      assert.equal(result.byteOffset, 4);
      assert.deepEqual([...result], [7, 9]);
    });

    it("partial view at offset 0 of a shared buffer", () => {
      const buffer = new ArrayBuffer(16);
      const full = new Int32Array(buffer);
      const partial = new Int32Array(buffer, 0, 2);
      full[3] = 5;
      partial[1] = 9;

      const [result] = assertSerializer().assertStringify(
        { full, partial },
        `{full:_.a=new Int32Array([0,9,0,5]),partial:new Int32Array(_.a.buffer,0,2)}`,
      ) as [{ full: Int32Array; partial: Int32Array }];
      assert.equal(result.partial.length, 2);
      assert.deepEqual([...result.partial], [0, 9]);
      assert.equal(result.partial.buffer, result.full.buffer);
    });

    it("partial view at offset 0 serialized before a higher-offset sibling", () => {
      // The first-seen view starts at offset 0 but doesn't span the whole
      // buffer; it must still serialize the full buffer so the sibling view at
      // offset 4 resolves against a correctly-sized buffer instead of a
      // truncated one (which would throw a RangeError during resume).
      const buffer = new ArrayBuffer(8);
      const head = new Uint8Array(buffer, 0, 4);
      const tail = new Uint8Array(buffer, 4, 4);
      head[0] = 1;
      tail[0] = 2;

      const [result] = assertSerializer().assertStringify(
        { head, tail },
        `{head:new Uint8Array(_.a=new Int8Array([1,0,0,0,2,0,0,0]).buffer,0,4),tail:new Uint8Array(_.a,4)}`,
      ) as [{ head: Uint8Array; tail: Uint8Array }];
      assert.equal(result.head.buffer.byteLength, 8);
      assert.deepEqual([...result.head], [1, 0, 0, 0]);
      assert.deepEqual([...result.tail], [2, 0, 0, 0]);
      assert.equal(result.head.buffer, result.tail.buffer);
    });

    it("BigInt64Array", () =>
      assertStringify(
        new BigInt64Array([1n, 2n, 3n]),
        `new BigInt64Array([1n,2n,3n])`,
      ));
    it("BigUint64Array", () =>
      assertStringify(
        new BigUint64Array([1n, 2n, 3n]),
        `new BigUint64Array([1n,2n,3n])`,
      ));
    it("partial view over a SharedArrayBuffer emits no hole", () => {
      if (typeof SharedArrayBuffer === "undefined") return;
      const ta = new Int8Array(new SharedArrayBuffer(8), 0, 2);
      assert.doesNotMatch(serialize(ta), /Int8Array\(,/);
    });

    it("BigInt64Array zero-filled", () =>
      assertStringify(new BigInt64Array(3), `new BigInt64Array(3)`));
  });

  describe("URL", () => {
    it("value", () =>
      assertStringify(
        new URL("https://example.com/?a=1&b=2"),
        `new URL("https://example.com/?a=1&b=2")`,
      ));
    it("duplicated", () => {
      const url = new URL("https://example.com");
      assertStringify(url, `new URL("https://example.com/")`);
      assertStringify([url, url], `[_.a=new URL("https://example.com/"),_.a]`);
    });
  });

  describe("Intl", () => {
    // The resolved options a runtime reports vary by ICU version, so assert on
    // rebuilt behavior rather than the payload text.
    const roundTrips = <T>(val: T, run: (v: T) => string) => {
      assert.equal(run(deserialize(val)), run(val));
    };

    it("emits a constructor call", () =>
      assert.match(
        serialize(new Intl.NumberFormat("en", { style: "percent" })),
        /^new Intl\.NumberFormat\("en",\{/,
      ));

    it("NumberFormat", () =>
      roundTrips(
        new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }),
        (f) => f.format(1234.5),
      ));

    it("Collator", () =>
      roundTrips(new Intl.Collator("de", { sensitivity: "base" }), (c) =>
        ["a", "A", "z", "ä"].sort(c.compare).join(""),
      ));

    it("PluralRules", () =>
      roundTrips(new Intl.PluralRules("en", { type: "ordinal" }), (p) =>
        [1, 2, 3, 4].map((n) => p.select(n)).join(","),
      ));

    it("ListFormat", () =>
      roundTrips(new Intl.ListFormat("en", { type: "disjunction" }), (l) =>
        l.format(["a", "b", "c"]),
      ));

    it("RelativeTimeFormat", () =>
      roundTrips(new Intl.RelativeTimeFormat("en", { numeric: "auto" }), (r) =>
        r.format(-1, "day"),
      ));

    it("DisplayNames", () =>
      roundTrips(new Intl.DisplayNames("en", { type: "region" }), (d) =>
        d.of("US")!,
      ));

    it("DateTimeFormat", () =>
      roundTrips(
        new Intl.DateTimeFormat("en", {
          dateStyle: "full",
          timeZone: "UTC",
        }),
        (f) => f.format(new Date(0)),
      ));

    it("Segmenter", () =>
      roundTrips(new Intl.Segmenter("en", { granularity: "word" }), (s) =>
        [...s.segment("hi there")].map((x) => x.segment).join("|"),
      ));

    hasDurationFormat &&
      it("DurationFormat", () =>
        roundTrips(new Intl.DurationFormat("en", { style: "long" }), (f) =>
          f.format({ hours: 1, minutes: 2 }),
        ));

    it("a long option string reused elsewhere resumes", () => {
      // The options object is temporary, so any reference recorded against it
      // must not be rebuilt by reading a property off the formatter.
      const tz = "America/Los_Angeles";
      const resumed = deserialize({
        f: new Intl.DateTimeFormat("en", { timeZone: tz }),
        tz,
      });
      assert.equal(resumed.tz, tz);
    });

    it("a long option string reused in a later flush resumes", () => {
      const tz = "America/Los_Angeles";
      const { scopes, apply } = createSerializeContext({});
      const boundary = {
        aborted: false,
        abort() {},
      } as any as Boundary;
      const ser = new SerializerState();
      apply(
        stringifyScopes(
          ser,
          [[1, {}, { f: new Intl.DateTimeFormat("en", { timeZone: tz }) }]],
          boundary,
        ),
      );
      apply(stringifyScopes(ser, [[2, {}, { tz }]], boundary));
      assert.equal((scopes.get(2) as any).tz, tz);
    });

    it("a reusable option member resumes in a later flush", () => {
      // `pluralCategories` is an array, so it is tracked as a reference rather
      // than a deduped string.
      const categories = ["one", "other"];
      const rules = new Intl.PluralRules("en");
      rules.resolvedOptions = () =>
        ({ locale: "en", pluralCategories: categories }) as any;
      const { scopes, apply } = createSerializeContext({});
      const boundary = {
        aborted: false,
        abort() {},
      } as any as Boundary;
      const ser = new SerializerState();
      apply(stringifyScopes(ser, [[1, {}, { p: rules }]], boundary));
      apply(stringifyScopes(ser, [[2, {}, { c: categories }]], boundary));
      assert.deepEqual((scopes.get(2) as any).c, categories);
    });

    it("takes the constructor name from dispatch, not the prototype", () => {
      // A `constructor` that answers the dispatch read honestly and the second
      // read with an attacker-chosen `name` must not reach the payload.
      const fmt = new Intl.NumberFormat("en");
      let reads = 0;
      Object.setPrototypeOf(
        fmt,
        new Proxy(Intl.NumberFormat.prototype, {
          get: (target, key) =>
            key === "constructor" && ++reads > 1
              ? { name: 'NumberFormat("en"),alert(1),(' }
              : Reflect.get(target, key),
        }),
      );
      assert.doesNotMatch(serialize(fmt), /alert/);
    });

    it("Locale", () => {
      const locale = new Intl.Locale("ja-JP-u-ca-japanese");
      assert.equal(serialize(locale), `new Intl.Locale("ja-JP-u-ca-japanese")`);
      assert.equal(deserialize(locale).toString(), locale.toString());
    });
  });

  describe("Temporal", () => {
    const roundTrips =
      (make: () => { toString(): string }, expected: string) => () => {
        const val = make();
        assert.equal(serialize(val), expected);
        assert.equal(deserialize(val).toString(), val.toString());
      };

    hasTemporal &&
      it(
        "Instant",
        roundTrips(
          () => Temporal.Instant.from("2024-01-05T15:30:45.123456789Z"),
          `Temporal.Instant.from("2024-01-05T15:30:45.123456789Z")`,
        ),
      );
    hasTemporal &&
      it(
        "Duration",
        roundTrips(
          () => Temporal.Duration.from({ hours: 1, minutes: 2, seconds: 3 }),
          `Temporal.Duration.from("PT1H2M3S")`,
        ),
      );
    hasTemporal &&
      it(
        "PlainDate keeps a non-ISO calendar",
        roundTrips(
          () =>
            Temporal.PlainDate.from({
              year: 2024,
              month: 1,
              day: 5,
              calendar: "japanese",
            }),
          `Temporal.PlainDate.from("2024-01-05[u-ca=japanese]")`,
        ),
      );
    hasTemporal &&
      it(
        "PlainDateTime",
        roundTrips(
          () => Temporal.PlainDateTime.from("2024-01-05T15:30:45.123456789"),
          `Temporal.PlainDateTime.from("2024-01-05T15:30:45.123456789")`,
        ),
      );
    hasTemporal &&
      it(
        "PlainMonthDay",
        roundTrips(
          () => Temporal.PlainMonthDay.from("01-05"),
          `Temporal.PlainMonthDay.from("01-05")`,
        ),
      );
    hasTemporal &&
      it(
        "PlainTime",
        roundTrips(
          () => Temporal.PlainTime.from("15:30:45"),
          `Temporal.PlainTime.from("15:30:45")`,
        ),
      );
    hasTemporal &&
      it(
        "PlainYearMonth",
        roundTrips(
          () => Temporal.PlainYearMonth.from("2024-01"),
          `Temporal.PlainYearMonth.from("2024-01")`,
        ),
      );
    hasTemporal &&
      it(
        "ZonedDateTime keeps the time zone",
        roundTrips(
          () =>
            Temporal.ZonedDateTime.from(
              "2024-01-05T15:30:45+09:00[Asia/Tokyo]",
            ),
          `Temporal.ZonedDateTime.from("2024-01-05T15:30:45+09:00[Asia/Tokyo]")`,
        ),
      );
  });

  describe("DataView", () => {
    it("full buffer", () => {
      const buf = new ArrayBuffer(8);
      new DataView(buf).setInt32(0, 123456);
      const rt = deserialize(new DataView(buf));
      assert.equal(rt.byteOffset, 0);
      assert.equal(rt.byteLength, 8);
      assert.equal(rt.getInt32(0), 123456);
    });

    it("partial view keeps offset and length", () => {
      const buf = new ArrayBuffer(16);
      const view = new DataView(buf, 4, 8);
      view.setFloat64(0, 1.5);
      const rt = deserialize(view);
      assert.equal(rt.byteOffset, 4);
      assert.equal(rt.byteLength, 8);
      assert.equal(rt.getFloat64(0), 1.5);
    });

    it("view reaching the end of the buffer omits the length", () => {
      const buf = new ArrayBuffer(8);
      assert.equal(
        serialize(new DataView(buf, 4)),
        `new DataView(new ArrayBuffer(8),4)`,
      );
      const rt = deserialize(new DataView(buf, 4));
      assert.equal(rt.byteOffset, 4);
      assert.equal(rt.byteLength, 4);
    });

    it("is unserializable over a SharedArrayBuffer rather than emitting a hole", () => {
      if (typeof SharedArrayBuffer === "undefined") return;
      const dv = new DataView(new SharedArrayBuffer(8), 0, 2);
      assert.doesNotMatch(serialize(dv), /DataView\(,/);
    });

    it("shares a buffer with a sibling view", () => {
      const buf = new ArrayBuffer(8);
      const rt = deserialize({ a: new DataView(buf), b: new Int8Array(buf) });
      assert.equal(rt.a.buffer, rt.b.buffer);
    });
  });

  describe("URLSearchParams", () => {
    it("empty", () =>
      assertStringify(new URLSearchParams(), `new URLSearchParams`));
    it("value", () =>
      assertStringify(
        new URLSearchParams("a=1&b=2"),
        `new URLSearchParams("a=1&b=2")`,
      ));
    it("duplicated", () => {
      const url = new URLSearchParams("a=1&b=2");
      assertStringify(url, `new URLSearchParams("a=1&b=2")`);
      assertStringify([url, url], `[_.a=new URLSearchParams("a=1&b=2"),_.a]`);
    });
  });

  describe("Headers", () => {
    it("empty", () => assertStringify(new Headers(), `new Headers`));
    it("value", () =>
      assertStringify(
        new Headers({ a: "1", b: "2" }),
        `new Headers({a:"1",b:"2"})`,
      ));
    it("duplicated", () => {
      const headers = new Headers({ a: "1", b: "2" });
      assertStringify(headers, `new Headers({a:"1",b:"2"})`);
      assertStringify(
        [headers, headers],
        `[_.a=new Headers({a:"1",b:"2"}),_.a]`,
      );
    });
    it("repeated set-cookie", () =>
      assertStringify(
        new Headers([
          ["set-cookie", "a=1"],
          ["set-cookie", "b=2"],
        ]),
        `new Headers([["set-cookie","a=1"],["set-cookie","b=2"]])`,
      ));
  });

  describe("FormData", () => {
    it("empty", () => assertStringify(new FormData(), `new FormData`));
    it("value", () => {
      const formData = new FormData();
      formData.append("a", "1");
      formData.append("b", "2");
      const [result] = assertSerializer().assertStringify(
        formData,
        `["a","1","b","2"].reduce((f,v,i,a)=>i%2&&f.append(a[i-1],v)||f,new FormData)`,
      ) as [FormData];
      assert.deepEqual(
        [...result.entries()],
        [
          ["a", "1"],
          ["b", "2"],
        ],
      );
    });
    it("duplicated", () => {
      const formData = new FormData();
      formData.append("a", "1");
      formData.append("b", "2");
      assertStringify(
        formData,
        `["a","1","b","2"].reduce((f,v,i,a)=>i%2&&f.append(a[i-1],v)||f,new FormData)`,
      );
      assertStringify(
        [formData, formData],
        `[_.a=["a","1","b","2"].reduce((f,v,i,a)=>i%2&&f.append(a[i-1],v)||f,new FormData),_.a]`,
      );
    });
    it("names an escaped-key variable in the unserializable error", () => {
      const scope = { "#LoopKey": new File(["x"], "x.txt") };
      setDebugInfo(scope, "page.marko", "1:1", {
        "#LoopKey": ["myVar", "2:6"],
      });
      assert.match(
        String(abortedStringifying([[1, scope, scope]])),
        /"myVar" in page\.marko:2:6/,
      );
    });
    it("names the variable when the unserializable value sits in a Set", () => {
      const scope = { selected: new Set([new File(["x"], "x.txt")]) };
      setDebugInfo(scope, "page.marko", "1:1", {
        selected: ["selected", "2:6"],
      });
      assert.match(
        String(abortedStringifying([[1, scope, scope]])),
        /"selected" in page\.marko:2:6/,
      );
    });
    it("describes every internal accessor prefix", async () => {
      const prefixes =
        await import("../common/constants/accessor-prefix.debug");
      for (const prefix of Object.values(prefixes)) {
        if (typeof prefix !== "string") continue;
        const scope = { [prefix + "#input/0"]: new File(["x"], "x.txt") };
        setDebugInfo(scope, "page.marko", "1:1");
        const message = String(abortedStringifying([[1, scope, scope]]));
        assert.doesNotMatch(message, /ControlledHandler:|#input\/0/, message);
        assert.match(
          message,
          /the [\w ]+( of `<input>`)? in page\.marko/,
          message,
        );
      }
    });
    it("aborts on File/Blob values instead of dropping them", () => {
      const formData = new FormData();
      formData.append("text", "ok");
      formData.append("file", new File(["body"], "x.txt"));
      const serializer = new SerializerState();
      let aborted: unknown;
      const boundary = {
        aborted: false,
        abort(err: unknown) {
          aborted = err;
        },
      } as any as Boundary;
      stringifyScopes(serializer, [[1, {}, { value: formData }]], boundary);
      assert.ok(aborted instanceof TypeError);
      assert.match((aborted as Error).message, /Unable to serialize/);
    });
  });

  describe("generator", () => {
    it("empty", () =>
      assertStringify((function* () {})(), `(function*(){})()`));
    it("single", () =>
      assertStringify(
        (function* () {
          yield 1;
        })(),
        `(function*(a){yield*a})([1])`,
      ));
    it("multiple", () =>
      assertStringify(
        (function* () {
          yield 1;
          yield 2;
          yield 3;
        })(),
        `(function*(a){yield*a})([1,2,3])`,
      ));
    it("nested", () =>
      assertStringify(
        (function* () {
          yield* (function* () {
            yield 1;
          })();
        })(),
        `(function*(a){yield*a})([1])`,
      ));

    it("yield undefined", () => {
      const gen = (function* () {
        yield 1;
        yield undefined;
        yield 2;
        yield undefined;
      })();
      assertStringify(gen, `(function*(a){yield*a})([1,$,2,$])`);
    });

    it("replays yields and return on resume", async () => {
      const gen = (function* () {
        yield 1;
        yield 2;
        return 3;
      })();
      const [result] = assertSerializer().assertStringify(
        gen,
        `(function*(a,r){yield*a;return r})([1,2],3)`,
      ) as [Generator];
      assert.deepEqual(await consumeIterator(result), {
        yielded: [1, 2],
        returned: 3,
        errored: undefined,
      });
    });

    it("dedupes a yielded value reused in the same flush", () => {
      const shared = { x: 1 };
      const gen = (function* () {
        yield shared;
      })();
      assertStringify(
        { gen, shared },
        `{gen:(function*(a){yield*a})(_.a=[_.b={x:1}]),shared:_.b}`,
      );
    });

    it("dedupes a yielded value reused across flushes", () => {
      const serializer = assertSerializer();
      const shared = { x: 1 };
      const gen = (function* () {
        yield shared;
      })();
      serializer.assertStringify(gen, `(function*(a){yield*a})(_.a=[{x:1}])`);
      serializer.assertStringify({ c: shared }, `{c:_.a[0]}`);
    });

    it("dedupes a returned value reused across flushes", () => {
      const serializer = assertSerializer();
      const shared = { x: 1 };
      // eslint-disable-next-line require-yield
      const gen = (function* () {
        return shared;
      })();
      serializer.assertStringify(
        gen,
        `(function*(a,r){yield*a;return r})([],_.a={x:1})`,
      );
      serializer.assertStringify({ c: shared }, `{c:_.a}`);
    });

    it("returns an ancestor", () => {
      const parent: any = { name: "p" };
      parent.gen = (function* () {
        yield 1;
        return parent;
      })();
      const rt = deserialize(parent);
      const iter = rt.gen as Generator;
      assert.deepEqual(iter.next(), { value: 1, done: false });
      assert.deepEqual(iter.next(), { value: rt, done: true });
    });

    it("partially consumed resumes as an exhausted sync generator", () => {
      const gen = (function* () {
        yield 1;
        yield 2;
      })();
      gen.next();
      const [result] = assertSerializer().assertStringify(
        gen,
        `(function*(){}())`,
      ) as [Generator];
      assert.equal(typeof result[Symbol.iterator], "function");
      assert.deepEqual([...result], []);
    });
  });

  describe("errors", () => {
    it("Error", () => assertStringify(new Error("test"), `new Error("test")`));
    it("EvalError", () =>
      assertStringify(new EvalError("test"), `new EvalError("test")`));
    it("RangeError", () =>
      assertStringify(new RangeError("test"), `new RangeError("test")`));
    it("ReferenceError", () =>
      assertStringify(
        new ReferenceError("test"),
        `new ReferenceError("test")`,
      ));
    it("SyntaxError", () =>
      assertStringify(new SyntaxError("test"), `new SyntaxError("test")`));
    it("TypeError", () =>
      assertStringify(new TypeError("test"), `new TypeError("test")`));
    it("URIError", () =>
      assertStringify(new URIError("test"), `new URIError("test")`));

    describe("cause", () => {
      it("truthy", () =>
        assertStringify(
          new Error("test", { cause: "x" }),
          `new Error("test",{cause:"x"})`,
        ));
      it("zero", () =>
        assertStringify(
          new Error("test", { cause: 0 }),
          `new Error("test",{cause:0})`,
        ));
      it("empty string", () =>
        assertStringify(
          new Error("test", { cause: "" }),
          `new Error("test",{cause:""})`,
        ));
      it("false", () =>
        assertStringify(
          new Error("test", { cause: false }),
          `new Error("test",{cause:!1})`,
        ));
      it("null", () =>
        assertStringify(
          new Error("test", { cause: null }),
          `new Error("test",{cause:null})`,
        ));
      it("absent", () =>
        assertStringify(new Error("test"), `new Error("test")`));
      it("circular applied as a deferred assignment", () => {
        const err = new Error("boom") as Error & { cause: unknown };
        const wrapper = { err };
        err.cause = wrapper;
        assertStringify(
          { wrapper },
          `{wrapper:_.a={err:_.b=new Error("boom")}},_.b.cause=_.a`,
        );
      });
      it("unserializable dropped but stays valid JS", () => {
        class Thing {}
        assertStringify(
          new Error("test", { cause: new Thing() }),
          `new Error("test")`,
        );
      });
    });

    describe("AggregateError", () => {
      it("empty", () =>
        assertStringify(new AggregateError([]), `new AggregateError([])`));
      it("single", () =>
        assertStringify(
          new AggregateError(["test"]),
          `new AggregateError(["test"])`,
        ));
      it("multiple", () =>
        assertStringify(
          new AggregateError(["test", "test2"]),
          `new AggregateError(["test","test2"])`,
        ));
      it("duplicate", () => {
        const error = new Error("test");
        assertStringify(
          new AggregateError([error, error], "test"),
          `new AggregateError([_.a=new Error("test"),_.a],"test")`,
        );
      });
      it("errors array referenced keeps identity on resume", () => {
        const agg = new AggregateError([new Error("test")], "test");
        const [result] = assertSerializer().assertStringify(
          { errors: agg.errors, agg },
          `{errors:_.a=[new Error("test")],agg:_.b=new AggregateError(_.a,"test")},_.b.errors=_.a`,
        ) as [{ errors: unknown; agg: AggregateError }];
        // The constructor copies its first arg; without the relink `agg.errors`
        // would be a distinct array from the shared `errors`.
        assert.equal(result.agg.errors, result.errors);
      });
      it("errors array with a deferred member keeps that member on resume", () => {
        const agg = new AggregateError([], "failed");
        const state = { agg };
        agg.errors = [state];
        const [result] = assertSerializer().assertStringify(
          state,
          `_.a={agg:_.c=new AggregateError(_.b=[],"failed")},_.b[0]=_.a,_.c.errors=_.b`,
        ) as [{ agg: AggregateError }];
        // The ancestor member fills the array after construction; without the
        // relink it lands on the pre-copy array and `agg.errors` stays empty.
        assert.equal(result.agg.errors.length, 1);
        assert.equal(result.agg.errors[0], result);
      });
      it("circular errors applied as a deferred assignment", () => {
        const agg = new AggregateError([], "test");
        const arr = [agg];
        agg.errors = arr;
        assertStringify(
          arr,
          `_.a=[_.b=new AggregateError([],"test")],_.b.errors=_.a`,
        );
      });
    });
  });

  describe("regexp", () => {
    it("literal", () => assertStringify(/abc/g, `/abc/g`));
    it("escapes < via the constructor", () =>
      assertStringify(/a<b/, `RegExp("a\\x3Cb")`));
    it("keeps a named group intact", () =>
      assertStringify(/(?<name>a)/, `RegExp("(?\\x3Cname>a)")`));
    it("keeps a lookbehind intact", () =>
      assertStringify(/(?<=a)b/, `RegExp("(?\\x3C=a)b")`));
    it("escapes < in </script>", () =>
      assertStringify(
        new RegExp("x</script>y"),
        `RegExp("x\\x3C\\\\/script>y")`,
      ));
    it("escapes a raw NUL in the source", () =>
      assertStringify(
        new RegExp("a" + String.fromCharCode(0) + "b"),
        `/a\\x00b/`,
      ));
    it("escapes a lone surrogate in the source", () =>
      assertStringify(new RegExp("a\ud800b"), `/a\\ud800b/`));
    it("leaves a paired surrogate intact", () =>
      assertStringify(new RegExp("a\u{1f600}b", "u"), `/a\u{1f600}b/u`));
    it("keeps the flags on the constructor form", () =>
      assertStringify(new RegExp("a<b", "gi"), `RegExp("a\\x3Cb","gi")`));
    it("leaves an unrelated escape alone while escaping a raw NUL", () =>
      assertStringify(
        new RegExp("\\d" + String.fromCharCode(0)),
        `/\\d\\x00/`,
      ));
    it("leaves an escaped paired surrogate intact", () =>
      assertStringify(
        new RegExp("\\\u{1f600}" + String.fromCharCode(0)),
        `/\\\u{1f600}\\x00/`,
      ));
  });

  describe("function", () => {
    it("known functions", () => {
      assertStringify(
        [console.log, Object, Math.pow, JSON.stringify],
        `[console.log,Object,Math.pow,JSON.stringify]`,
      );
    });

    it("unknown functions", () => {
      const fn = () => 1;
      assertStringify([fn, "a"], `[,"a"]`);
    });

    it("server-only timers are unknown", () => {
      assertStringify([setImmediate, clearImmediate, "a"], `[,,"a"]`);
    });
  });

  describe("registry", () => {
    it("reference object", () => {
      const obj = { a: 1 };
      register("obj", obj);
      assertStringify(obj, `_._.obj`, { _: { obj } });
    });

    it("reference function", () => {
      const fn = () => 1;
      register("fn", fn);
      assertStringify(fn, `_._.fn`, { _: { fn } });
    });

    it("reference non object key id", () => {
      const obj = { a: 1 };
      register("a-b-c", obj);
      assertStringify(obj, `_._["a-b-c"]`, { _: { "a-b-c": obj } });
    });

    it("scoped reference", () => {
      // Registered values invoke their factory through the serialize
      // context (`_(1,"fn")`), which resolves the scope by id. The factory
      // receives the scope before its scope flush applies, so it must not read
      // from it eagerly.
      const scope = { [K_SCOPE_ID]: 1, value: 1 };
      const builder = (s: typeof scope) => () => s.value;
      const fn = builder(scope);
      register("fn", fn, scope);
      const scopes = assertStringifyScopes(
        [
          [1, scope, { value: 1 }],
          [2, {}, { fn }],
        ],
        `_=>[1,{value:1},{fn:_(1,"fn")}]`,
        { _: { fn: builder } },
      );
      assert.equal((scopes.get(2)!.fn as () => number)(), 1);
    });

    it("scoped reference referenced from own scope", () => {
      // scope.fn and the serialized fn are the same closure; the first use
      // claims a binding so the repeat shares one factory call (and one
      // identity).
      const scope = { [K_SCOPE_ID]: 1, value: 1 } as any;
      const builder = (s: typeof scope) => () => s.value;
      scope.fn = builder(scope);
      register("fn", scope.fn, scope);
      const scopes = assertStringifyScopes(
        [
          [1, scope, { value: 1, fn: scope.fn }],
          [2, {}, { fn: scope.fn }],
        ],
        `_=>[1,{value:1,fn:_.a=_(1,"fn")},{fn:_.a}]`,
        { _: { fn: builder } },
      );
      assert.equal(scopes.get(1)!.fn, scopes.get(2)!.fn);
      assert.equal((scopes.get(2)!.fn as () => number)(), 1);
    });

    describe("scoped reference with locals", () => {
      const builder =
        (s: { value: number }, locals: Record<string, any>) => () => [
          s.value,
          locals,
        ];

      it("passes locals to the factory", () => {
        const scope = { [K_SCOPE_ID]: 1, value: 1 };
        const fn = builder(scope, { a: 1 });
        register("fn", fn, scope, () => [{ a: 1 }]);
        const scopes = assertStringifyScopes(
          [
            [1, scope, { value: 1 }],
            [2, {}, { fn }],
          ],
          `_=>[1,{value:1},{fn:_._.fn(_(1),{a:1})}]`,
          { _: { fn: builder } },
        );
        assert.deepEqual((scopes.get(2)!.fn as () => unknown)(), [1, { a: 1 }]);
      });

      it("shares a local written again later", () => {
        const scope = { [K_SCOPE_ID]: 1, value: 1 };
        const item = { text: "x" };
        const fn = builder(scope, { item });
        register("fn", fn, scope, () => [{ item }]);
        const scopes = assertStringifyScopes(
          [
            [1, scope, { value: 1 }],
            [2, {}, { fn, item }],
          ],
          `_=>[1,{value:1},{fn:_._.fn(_(1),_.a={item:_.b={text:"x"}}),item:_.b}]`,
          { _: { fn: builder } },
        );
        const [, locals] = (scopes.get(2)!.fn as () => any)();
        assert.equal(locals.item, scopes.get(2)!.item);
      });

      it("shares a long string local written again later", () => {
        const scope = { [K_SCOPE_ID]: 1, value: 1 };
        const label = "a long repeated label";
        const fn = builder(scope, { label });
        register("fn", fn, scope, () => [{ label }]);
        const scopes = assertStringifyScopes(
          [
            [1, scope, { value: 1 }],
            [2, {}, { fn, label }],
          ],
          `_=>[1,{value:1},{fn:_._.fn(_(1),{label:_.a="a long repeated label"}),label:_.a}]`,
          { _: { fn: builder } },
        );
        const [, locals] = (scopes.get(2)!.fn as () => any)();
        assert.equal(locals.label, scopes.get(2)!.label);
      });

      // A cycle through locals is assigned after the call, so the factory
      // (like `_content_closures`) must read its locals only when invoked.
      it("serializes a local holding the registered value", () => {
        const scope = { [K_SCOPE_ID]: 1, value: 1 };
        const item: any = { text: "x" };
        const fn = builder(scope, { item });
        item.fn = fn;
        register("fn", fn, scope, () => [{ item }]);
        const scopes = assertStringifyScopes(
          [
            [1, scope, { value: 1 }],
            [2, {}, { fn }],
          ],
          `_=>(_([1,{value:1},{fn:_.b=_._.fn(_(1),_.a={item:_.c={text:"x"}})}]),_.c.fn=_.b,0)`,
          { _: { fn: builder } },
        );
        const resumed = scopes.get(2)!.fn as () => any;
        const [, locals] = resumed();
        assert.equal(locals.item.fn, resumed);
      });

      it("serializes a local pointing back at the object being written", () => {
        const scope = { [K_SCOPE_ID]: 1, value: 1 };
        const owner: any = {};
        const fn = builder(scope, { owner });
        owner.fn = fn;
        register("fn", fn, scope, () => [{ owner }]);
        const scopes = assertStringifyScopes(
          [
            [1, scope, { value: 1 }],
            [2, {}, { owner }],
          ],
          `_=>(_([1,{value:1},{owner:_.a={fn:_._.fn(_(1),_.b={})}}]),_.b.owner=_.a,0)`,
          { _: { fn: builder } },
        );
        const resumedOwner = scopes.get(2)!.owner as any;
        const [, locals] = resumedOwner.fn();
        assert.equal(locals.owner, resumedOwner);
      });
    });

    it("scoped reference repeated", () => {
      const scope = { [K_SCOPE_ID]: 1, value: 1 };
      const builder = (s: typeof scope) => () => s.value;
      const fn = builder(scope);
      register("fn", fn, scope);
      const scopes = assertStringifyScopes(
        [
          [1, scope, { value: 1 }],
          [2, {}, { fn1: fn, fn2: fn }],
        ],
        `_=>[1,{value:1},{fn1:_.a=_(1,"fn"),fn2:_.a}]`,
        { _: { fn: builder } },
      );
      assert.equal(scopes.get(2)!.fn1, scopes.get(2)!.fn2);
      assert.equal((scopes.get(2)!.fn1 as () => number)(), 1);
    });

    it("scoped reference scope reused across flushes", () => {
      // flush 2 references the scope directly — it must resolve through
      // the serialize context rather than claiming a binding.
      const scope = { [K_SCOPE_ID]: 1, value: 1 };
      const builder = (s: typeof scope) => () => s.value;
      const fn = builder(scope);
      register("fn", fn, scope);
      const { scopes, apply } = createSerializeContext({ _: { fn: builder } });
      const serializer = new SerializerState();
      const boundary = {
        aborted: false,
        abort() {},
      } as any as Boundary;
      const first = stringifyScopes(
        serializer,
        [
          [1, scope, { value: 1 }],
          [2, {}, { fn }],
        ],
        boundary,
      );
      assert.equal(first, `_=>[1,{value:1},{fn:_(1,"fn")}]`);
      apply(first);
      const second = stringifyScopes(
        serializer,
        [[3, {}, { scope }]],
        boundary,
      );
      assert.equal(second, `_=>[3,{scope:_(1)}]`);
      apply(second);
      assert.equal(scopes.get(3)!.scope, scopes.get(1));
    });
  });

  describe("serializer", () => {
    it("multiple flushes", () => {
      const serializer = assertSerializer();
      serializer.assertStringify({ a: 1 }, `{a:1}`);
      serializer.assertStringify({ a: 2 }, `{a:2}`);
    });

    it("multiple flushes with shared references", () => {
      const serializer = assertSerializer();
      const obj = { a: 1 };
      serializer.assertStringify(obj, `{a:1}`);
      serializer.assertStringify(obj, `_(1).value`);
    });

    it("multiple flushes with shared references and nested", () => {
      const serializer = assertSerializer();
      const nested = { b: 1 };
      const obj = { a: nested };
      serializer.assertStringify(obj, `{a:{b:1}}`);
      serializer.assertStringify({ c: nested }, `{c:_(1).value.a}`);
      serializer.assertStringify({ d: nested }, `{d:_.a=_(1).value.a}`);
    });
  });

  describe("channel calls", () => {
    it("holds back a call queued for another ready channel", () => {
      const { boundary } = abortingBoundary();
      const serializer = new SerializerState();
      const a = new Set();
      const b = new Set();
      queueCall(serializer, 1, a, "add", { readyId: "a" });
      queueCall(serializer, 2, b, "add", { readyId: "b" });

      assert.equal(hasMatchingCalls(serializer, "a"), true);
      assert.equal(hasMatchingCalls(serializer, "b"), true);
      assert.deepEqual(pendingReadyChannel(serializer), { readyId: "a" });
      assert.equal(
        stringifyScopes(serializer, [[1, {}, { a, b }]], boundary, {
          readyId: "a",
        }),
        `_=>(_([1,{a:_.a=new Set,b:new Set}]),_.a.add(1),0)`,
      );

      assert.equal(hasMatchingCalls(serializer, "b"), true);
    });

    it("drops only the queued call it undoes", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const subs = new Set();
      const ready = { readyId: "a" };
      const kept = { [K_SCOPE_ID]: 3 };
      const dropped = { [K_SCOPE_ID]: 4 };
      const droppedReady = { [K_SCOPE_ID]: 5 };
      stringifyScopes(serializer, [[1, {}, { subs }]], boundary);
      queueCall(serializer, { [K_SCOPE_ID]: 2 }, subs, "add", ready);
      queueCall(serializer, droppedReady, subs, "add", ready);
      queueCall(serializer, kept, subs, "add", undefined);
      queueCall(serializer, dropped, subs, "add", undefined);
      assert.equal(
        dropQueuedCall(serializer, dropped, subs, "add", undefined),
        true,
      );
      assert.equal(
        dropQueuedCall(serializer, dropped, subs, "add", undefined),
        false,
      );
      assert.equal(
        dropQueuedCall(serializer, kept, subs, "delete", undefined),
        false,
      );
      assert.equal(
        dropQueuedCall(serializer, droppedReady, subs, "add", ready),
        true,
      );
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>((_.a=_(1).subs).add(_(3)),0)`,
      );
      assert.equal(
        stringifyScopes(serializer, [], boundary, ready),
        `_=>(_.a.add(_(2)),0)`,
      );
      assert.deepEqual(aborted, []);
    });

    it("holds ready streams' calls in order while main flushes", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const subs = new Set();
      const a = { readyId: "a" };
      const b = { readyId: "b" };
      stringifyScopes(serializer, [[1, {}, { subs }]], boundary);
      queueCall(serializer, { [K_SCOPE_ID]: 2 }, subs, "add", b);
      queueCall(serializer, { [K_SCOPE_ID]: 3 }, subs, "add", undefined);
      queueCall(serializer, { [K_SCOPE_ID]: 4 }, subs, "add", a);
      queueCall(serializer, { [K_SCOPE_ID]: 5 }, subs, "add", b);
      assert.equal(hasMatchingCalls(serializer, undefined), true);
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>((_.a=_(1).subs).add(_(3)),0)`,
      );
      assert.equal(hasMatchingCalls(serializer, undefined), false);
      assert.equal(pendingReadyChannel(serializer), b);
      assert.equal(
        stringifyScopes(serializer, [], boundary, b),
        `_=>(_.a.add(_(2)),_.a.add(_(5)),0)`,
      );
      assert.equal(pendingReadyChannel(serializer), a);
      assert.equal(
        stringifyScopes(serializer, [], boundary, a),
        `_=>(_.a.add(_(4)),0)`,
      );
      assert.equal(pendingReadyChannel(serializer), undefined);
      assert.deepEqual(aborted, []);
    });

    it("wraps a queued call's object only when it writes an assignment", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const subs = new Set();
      stringifyScopes(serializer, [[1, {}, { subs }]], boundary);
      assert.equal(
        stringifyScopes(serializer, [[2, {}, { subs }]], boundary),
        `_=>[2,{subs:_(1).subs}]`,
      );
      queueCall(serializer, { [K_SCOPE_ID]: 3 }, subs, "delete", undefined);
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>((_.a=_(1).subs).delete(_(3)),0)`,
      );
      queueCall(serializer, { [K_SCOPE_ID]: 4 }, subs, "delete", undefined);
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>(_.a.delete(_(4)),0)`,
      );
      assert.deepEqual(aborted, []);
    });

    it("assigns a binding to a mutated object seen for the first time", () => {
      const { boundary } = abortingBoundary();
      const serializer = new SerializerState();
      const set = new Set();
      queueCall(serializer, 1, set, "add", undefined);
      assert.equal(
        stringifyScopes(serializer, [[1, {}, {}]], boundary),
        `_=>((_.a=new Set).add(1),0)`,
      );
    });

    it("aborts when a mutated object or value cannot be serialized", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      queueCall(
        serializer,
        function value() {},
        function object() {},
        "add",
        undefined,
      );
      stringifyScopes(serializer, [[1, {}, {}]], boundary);
      assert.equal(aborted.length, 2);
      for (const err of aborted) {
        assert.match(String(err), /Unable to serialize\./);
      }
    });

    it("aborts when a value is shared between independent ready channels", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const shared = { x: 1 };
      stringifyScopes(serializer, [[1, {}, { shared }]], boundary, {
        readyId: "a",
      });
      stringifyScopes(serializer, [[2, {}, { shared }]], boundary, {
        readyId: "b",
      });
      assert.equal(aborted.length, 1);
      assert.match(
        String(aborted[0]),
        /shared between independently lazy loaded content/,
      );
    });

    it("shares a repeated string only within its ready payload", () => {
      const { boundary } = abortingBoundary();
      const serializer = new SerializerState();
      const parent = { readyId: "a" };
      const label = "Northumberland";
      assert.equal(
        stringifyScopes(serializer, [[1, {}, { label }]], boundary, parent),
        `_=>[1,{label:"Northumberland"}]`,
      );
      assert.equal(
        stringifyScopes(
          serializer,
          [[2, {}, { label, title: label }]],
          boundary,
          {
            readyId: "b",
            parent,
          },
        ),
        `_=>[2,{label:_.a="Northumberland",title:_.a}]`,
      );
      assert.equal(takeChannelDeps(serializer), null);
    });

    it("reaches a value serialized by an ancestor ready channel", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const parent = { readyId: "a" };
      const shared = { x: 1 };
      stringifyScopes(serializer, [[1, {}, { shared }]], boundary, parent);
      assert.equal(
        stringifyScopes(serializer, [[2, {}, { shared }]], boundary, {
          readyId: "b",
          parent,
        }),
        `_=>[2,{shared:_(1).shared}]`,
      );
      assert.deepEqual([...takeChannelDeps(serializer)!], ["a"]);
      assert.deepEqual(aborted, []);
    });

    it("keeps a main-stream value reachable after a ready stream reuses it", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const shared = { x: 1 };
      const ready = { readyId: "a" };
      stringifyScopes(serializer, [[1, {}, { shared }]], boundary);
      assert.equal(
        stringifyScopes(
          serializer,
          [[2, {}, { a: shared, b: shared }]],
          boundary,
          ready,
        ),
        `_=>[2,{a:_(1).shared,b:_(1).shared}]`,
      );
      assert.equal(
        stringifyScopes(serializer, [[3, {}, { shared }]], boundary),
        `_=>[3,{shared:_(1).shared}]`,
      );
      assert.deepEqual(aborted, []);
    });

    it("claims no id for a main-stream object a ready stream mutates", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const subs = new Set();
      const ready = { readyId: "a" };
      stringifyScopes(serializer, [[1, {}, { subs }]], boundary);
      queueCall(serializer, { [K_SCOPE_ID]: 2 }, subs, "add", ready);
      assert.equal(
        stringifyScopes(serializer, [], boundary, ready),
        `_=>(_(1).subs.add(_(2)),0)`,
      );
      queueCall(serializer, { [K_SCOPE_ID]: 3 }, subs, "add", undefined);
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>((_.a=_(1).subs).add(_(3)),0)`,
      );
      assert.equal(
        stringifyScopes(serializer, [[4, {}, { subs }]], boundary),
        `_=>[4,{subs:_.a}]`,
      );
      assert.deepEqual(aborted, []);
    });

    it("claims no id for an ancestor channel's object a child channel mutates", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const subs = new Set();
      const parent = { readyId: "a" };
      const child = { readyId: "b", parent };
      stringifyScopes(serializer, [[1, {}, { subs }]], boundary, parent);
      queueCall(serializer, { [K_SCOPE_ID]: 2 }, subs, "add", child);
      assert.equal(
        stringifyScopes(serializer, [], boundary, child),
        `_=>(_(1).subs.add(_(2)),0)`,
      );
      assert.deepEqual([...takeChannelDeps(serializer)!], ["a"]);
      queueCall(serializer, { [K_SCOPE_ID]: 3 }, subs, "add", parent);
      assert.equal(
        stringifyScopes(serializer, [], boundary, parent),
        `_=>((_.a=_(1).subs).add(_(3)),0)`,
      );
      assert.deepEqual(aborted, []);
    });

    it("claims no id for a main-stream value a ready stream's deferred call writes", () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const shared = { x: 1 };
      const ready = { readyId: "a" };
      const root: any = {};
      root.set = new Set([root, shared]);
      stringifyScopes(serializer, [[1, {}, { shared }]], boundary);
      assert.equal(
        stringifyScopes(serializer, [[2, {}, { root }]], boundary, ready),
        `_=>(_([2,{root:_.b={set:_.a=new Set}}]),_.a.add(_.b),_.a.add(_(1).shared),0)`,
      );
      assert.equal(
        stringifyScopes(serializer, [[3, {}, { shared }]], boundary),
        `_=>[3,{shared:_(1).shared}]`,
      );
      assert.deepEqual(aborted, []);
    });

    it("claims no id for a main-stream value a ready stream writes where no path reaches", async () => {
      const { boundary, aborted } = abortingBoundary();
      const serializer = new SerializerState();
      const shared = { x: 1 };
      const ready = { readyId: "a" };
      // eslint-disable-next-line require-yield
      const g = (function* () {
        return shared;
      })();
      const p = Promise.resolve(shared);
      stringifyScopes(serializer, [[1, {}, { shared }]], boundary);
      assert.equal(
        stringifyScopes(serializer, [[2, {}, { g, p }]], boundary, ready),
        `_=>[2,{g:(function*(a,r){yield*a;return r})([],_(1).shared),p:(p=>p=new Promise((f,r)=>_.a={f,r(e){p.catch(_=>0);r(e)}}))()}]`,
      );
      await tick();
      assert.equal(
        stringifyScopes(serializer, [], boundary, ready),
        `_=>(_.a.f(_(1).shared),0)`,
      );
      assert.equal(
        stringifyScopes(serializer, [[3, {}, { shared }]], boundary),
        `_=>[3,{shared:_(1).shared}]`,
      );
      assert.deepEqual(aborted, []);
    });
  });

  describe("globals", () => {
    it("writes a global string again in a later flush", () => {
      const { scopes, apply } = createSerializeContext();
      const serializer = new SerializerState();
      const boundary = {
        aborted: false,
        abort() {},
      } as any as Boundary;
      const msg = "this string is long enough to dedup";
      const globals = { settings: { msg } };
      const first = stringifyScopes(
        serializer,
        [[0, globals, globals]],
        boundary,
      );
      assert.equal(
        first,
        `_=>[0,{settings:{msg:"this string is long enough to dedup"}}]`,
      );
      apply(first);
      const second = stringifyScopes(
        serializer,
        [[1, {}, { data: { text: msg } }]],
        boundary,
      );
      assert.equal(second, `_=>[1,{data:{text:"${msg}"}}]`);
      apply(second);
      assert.equal(
        (scopes.get(1)!.data as { text: string }).text,
        (scopes.get(0)!.settings as { msg: string }).msg,
      );
    });

    it("references an object first serialized in globals from a later flush", () => {
      const { scopes, apply } = createSerializeContext();
      const serializer = new SerializerState();
      const boundary = {
        aborted: false,
        abort() {},
      } as any as Boundary;
      const settings = { msg: 1 };
      const globals = { settings };
      const first = stringifyScopes(
        serializer,
        [[0, globals, globals]],
        boundary,
      );
      assert.equal(first, `_=>[0,{settings:{msg:1}}]`);
      apply(first);
      const second = stringifyScopes(
        serializer,
        [[1, {}, { settings }]],
        boundary,
      );
      assert.equal(second, `_=>[1,{settings:_(0).settings}]`);
      apply(second);
      assert.equal(scopes.get(1)!.settings, scopes.get(0)!.settings);
    });

    it("references a value shared with globals within the same flush", () => {
      const { scopes, apply } = createSerializeContext();
      const serializer = new SerializerState();
      const boundary = {
        aborted: false,
        abort() {},
      } as any as Boundary;
      const settings = { msg: 1 };
      const globals = { settings };
      const payload = stringifyScopes(
        serializer,
        [
          [0, globals, globals],
          [1, {}, { settings }],
        ],
        boundary,
      );
      assert.equal(payload, `_=>[0,{settings:_.a={msg:1}},{settings:_.a}]`);
      apply(payload);
      assert.equal(scopes.get(1)!.settings, scopes.get(0)!.settings);
    });
  });

  describe("promise", () => {
    it("resolves", async () => {
      const serializer = assertSerializer();
      const obj = { x: 1 };
      const promise = Promise.resolve(obj);
      const [result] = await serializer.assertStringify(
        promise,
        `(p=>p=new Promise((f,r)=>_.a={f,r(e){p.catch(_=>0);r(e)}}))()`,
        `_.a.f(_.a={x:1})`,
      );
      assert.deepEqual(serializer.get("a"), obj);
      assert.deepEqual(await result, obj);
    });

    it("rejects", async () => {
      const serializer = assertSerializer();
      const error = new Error("test");
      const promise = Promise.reject(error);
      const [result] = await serializer.assertStringify(
        promise,
        `(p=>p=new Promise((f,r)=>_.a={f,r(e){p.catch(_=>0);r(e)}}))()`,
        `_.a.r(_.a=new Error("test"))`,
      );
      assert.deepEqual(serializer.get("a"), error);
      await assert.rejects(result, error);
    });

    it("writes a settled string again in a later flush", async () => {
      const serializer = assertSerializer();
      const msg = "this string is long enough to dedup";
      const [result] = await serializer.assertStringify(
        Promise.resolve(msg),
        `(p=>p=new Promise((f,r)=>_.a={f,r(e){p.catch(_=>0);r(e)}}))()`,
        `_.a.f("${msg}")`,
      );
      assert.equal(await result, msg);
      serializer.assertStringify({ msg }, `{msg:"${msg}"}`);
    });
  });

  describe("async generator", () => {
    it("resolves", async () => {
      const serializer = assertSerializer();
      const yielded = [{ x: 1 }, { y: 2 }];
      const returned = { z: 3 };
      const [result] = await serializer.assertStringify(
        (async function* () {
          yield* yielded;
          return returned;
        })(),
        `(async function*(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()])){for(i of a)v=await i,i!=l&&(yield v);return v})(_.a={})`,
        `_.a.f(_.b={x:1})`,
        `_.a.f(_.c={y:2})`,
        `_.a.r(_.d={z:3})`,
      );

      assert.deepEqual(await consumeIterator(result), {
        yielded,
        returned,
        errored: undefined,
      });
    });

    it("rejects", async () => {
      const serializer = assertSerializer();
      const yielded = [{ x: 1 }, { y: 2 }];
      const errored = new Error("boom");
      const [result] = await serializer.assertStringify(
        (async function* () {
          yield* yielded;
          throw errored;
        })(),
        `(async function*(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()])){for(i of a)v=await i,i!=l&&(yield v);return v})(_.a={})`,
        `_.a.f(_.b={x:1})`,
        `_.a.f(_.c={y:2})`,
        `_.a.j(_.d=new Error("boom"))`,
      );

      assert.deepEqual(await consumeIterator(result), {
        yielded,
        errored,
        returned: undefined,
      });
    });
    it("stops following the iterator once the boundary aborts", async () => {
      const { boundary } = abortingBoundary();
      const serializer = new SerializerState();
      let release!: () => void;
      const gate = new Promise<void>((resolve) => (release = resolve));
      const iter = (async function* () {
        yield 1;
        await gate;
        yield 2;
      })();

      stringifyScopes(serializer, [[1, {}, { iter }]], boundary);
      await tick();
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>(_.a.f(1),0)`,
      );

      boundary.aborted = true;
      release();
      await tick();
      assert.equal(stringifyScopes(serializer, [], boundary), "");
    });

    it("partially consumed resumes as an exhausted async generator", async () => {
      const iter = (async function* () {
        yield 1;
        yield 2;
      })();
      await iter.next();
      const [result] = assertSerializer().assertStringify(
        iter,
        `(async function*(){}())`,
      ) as [AsyncGenerator];
      assert.equal(typeof result[Symbol.asyncIterator], "function");
      assert.deepEqual(await consumeIterator(result), {
        yielded: [],
        returned: undefined,
        errored: undefined,
      });
    });
  });

  describe("readable stream", () => {
    it("resolves with sync flushes", async () => {
      const serializer = assertSerializer();
      const yielded = [{ x: 1 }, { y: 2 }];
      const stream = new ReadableStream({
        start(ctrl) {
          for (const value of yielded) {
            ctrl.enqueue(value);
          }
          ctrl.close();
        },
      });
      const [result] = await serializer.assertStringify(
        stream,
        `new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}})`,
        `_.a.f(_.b={x:1}),_.a.f(_.c={y:2})`,
        `_.a.r()`,
      );

      assert.deepEqual(await consumeReader(result.getReader()), {
        yielded,
        returned: undefined,
        errored: undefined,
      });
    });

    it("resolves with async flushes", async () => {
      const serializer = assertSerializer();
      const yielded = [{ x: 1 }, { y: 2 }];
      const stream = new ReadableStream({
        async start(ctrl) {
          for (const value of yielded) {
            ctrl.enqueue(value);
            await new Promise((r) => setTimeout(r, 0));
          }
          ctrl.close();
        },
      });
      const [result] = await serializer.assertStringify(
        stream,
        `new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}})`,
        `_.a.f(_.b={x:1})`,
        `_.a.f(_.c={y:2})`,
        `_.a.r()`,
      );

      assert.deepEqual(await consumeReader(result.getReader()), {
        yielded,
        returned: undefined,
        errored: undefined,
      });
    });

    it("rejects sync", async () => {
      const serializer = assertSerializer();
      const yielded = [{ x: 1 }, { y: 2 }];
      const errored = new Error("boom");
      const stream = new ReadableStream({
        start(ctrl) {
          for (const value of yielded) {
            ctrl.enqueue(value);
          }
          ctrl.error(errored);
        },
      });
      const [result] = await serializer.assertStringify(
        stream,
        `new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}})`,
        `_.a.j(_.b=new Error("boom"))`,
      );

      assert.deepEqual(await consumeReader(result.getReader()), {
        yielded: [],
        returned: undefined,
        errored,
      });
    });

    it("rejects async", async () => {
      const serializer = assertSerializer();
      const yielded = [{ x: 1 }];
      const errored = new Error("boom");
      const stream = new ReadableStream({
        async start(ctrl) {
          for (const value of yielded) {
            ctrl.enqueue(value);
            await new Promise((r) => setTimeout(r, 0));
          }
          ctrl.error(errored);
        },
      });
      const [result] = await serializer.assertStringify(
        stream,
        `new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}})`,
        `_.a.f(_.b={x:1})`,
        `_.a.j(_.c=new Error("boom"))`,
      );

      assert.deepEqual(await consumeReader(result.getReader()), {
        yielded,
        returned: undefined,
        errored,
      });
    });

    it("reports a locked stream in debug", () => {
      const stream = new ReadableStream();
      stream.getReader();
      assert.match(
        String(abortedStringifying([[1, {}, { stream }]])),
        /\(reading stream\)\. The ReadableStream is locked/,
      );
    });
  });

  describe("aborted boundary", () => {
    it("stops reading a ReadableStream", async () => {
      const { boundary } = abortingBoundary();
      const serializer = new SerializerState();
      let ctrl!: ReadableStreamDefaultController<Uint8Array>;
      const stream = new ReadableStream<Uint8Array>({
        start: (c) => (ctrl = c),
      });

      stringifyScopes(serializer, [[1, {}, { stream }]], boundary);
      ctrl.enqueue(new Uint8Array([1]));
      await tick();
      assert.equal(
        stringifyScopes(serializer, [], boundary),
        `_=>(_.a.f(_.b=new Uint8Array([1])),0)`,
      );

      boundary.aborted = true;
      ctrl.enqueue(new Uint8Array([2]));
      await tick();
      assert.equal(stringifyScopes(serializer, [], boundary), "");
    });
  });

  describe("request", () => {
    it("url only", () =>
      assertStringify(
        new Request("https://ebay.com/"),
        `new Request("https://ebay.com/")`,
      ));
    it("method", () =>
      assertStringify(
        new Request("https://ebay.com/", { method: "POST" }),
        `new Request("https://ebay.com/",{method:"POST"})`,
      ));

    it("headers", () => {
      const req = new Request("https://ebay.com/", {
        headers: { "content-type": "text/plain" },
        method: "POST",
      });
      assertStringify(
        req,
        `new Request("https://ebay.com/",{headers:{"content-type":"text/plain"},method:"POST"})`,
      );

      assertStringify(
        { req: req, headers: req.headers },
        `{req:_.a=new Request("https://ebay.com/",{headers:{"content-type":"text/plain"},method:"POST"}),headers:_.a.headers}`,
      );
    });

    it("headers deduped when serialized before the request", () => {
      const req = new Request("https://ebay.com/", {
        headers: { "content-type": "text/plain" },
        method: "POST",
      });
      // Headers already serialized standalone: the request reuses that ref
      // instead of re-emitting the entries inline and clobbering it.
      const [result] = assertSerializer().assertStringify(
        { a: req.headers, b: req, c: req.headers },
        `{a:_.a=new Headers({"content-type":"text/plain"}),b:new Request("https://ebay.com/",{headers:_.a,method:"POST"}),c:_.a}`,
      ) as [{ a: Headers; b: Request; c: Headers }];
      assert.equal(result.a, result.c);
      assert.equal(result.a.get("content-type"), "text/plain");
      assert.equal(result.b.headers.get("content-type"), "text/plain");
    });

    it("cache", () =>
      assertStringify(
        new Request("https://ebay.com/", { cache: "no-store" }),
        `new Request("https://ebay.com/",{cache:"no-store"})`,
      ));

    it("credentials", () =>
      assertStringify(
        new Request("https://ebay.com/", { credentials: "omit" }),
        `new Request("https://ebay.com/",{credentials:"omit"})`,
      ));

    it("integrity", () =>
      assertStringify(
        new Request("https://ebay.com/", { integrity: "sha-256" }),
        `new Request("https://ebay.com/",{integrity:"sha-256"})`,
      ));

    it("keepalive", () =>
      assertStringify(
        new Request("https://ebay.com/", { keepalive: true }),
        `new Request("https://ebay.com/",{keepalive:true})`,
      ));

    it("mode", () =>
      assertStringify(
        new Request("https://ebay.com/", { mode: "no-cors" }),
        `new Request("https://ebay.com/",{mode:"no-cors"})`,
      ));

    it("redirect", () =>
      assertStringify(
        new Request("https://ebay.com/", { redirect: "manual" }),
        `new Request("https://ebay.com/",{redirect:"manual"})`,
      ));

    it("referrer", () =>
      assertStringify(
        new Request("https://ebay.com/", { referrer: "https://google.com/" }),
        `new Request("https://ebay.com/",{referrer:"https://google.com/"})`,
      ));

    it("referrerPolicy", () =>
      assertStringify(
        new Request("https://ebay.com/", { referrerPolicy: "no-referrer" }),
        `new Request("https://ebay.com/",{referrerPolicy:"no-referrer"})`,
      ));

    shouldTestRequestAndResponse &&
      it("body", async () => {
        const serializer = assertSerializer();
        const obj = { a: 1 };
        const request = new Request("https://ebay.com/", {
          method: "POST",
          duplex: "half",
          body: JSON.stringify(obj),
        } as any);
        const [result] = await serializer.assertStringify(
          request,
          `new Request("https://ebay.com/",{body:new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}}),duplex:"half",headers:{"content-type":"text/plain;charset=UTF-8"},method:"POST"})`,
          `_.a.f(_.b=new Uint8Array([123,34,97,34,58,49,125])),_.a.r()`,
        );

        assert.deepEqual(await result.json(), obj);
      });

    shouldTestRequestAndResponse &&
      it("unserializable body stays valid JS", () => {
        // A locked body stream cannot be serialized; the body is dropped, but
        // the result must remain syntactically valid — `new Request(url,{...})`,
        // never `new Request(url})`.
        const request = new Request("https://ebay.com/", {
          method: "POST",
          duplex: "half",
          body: new ReadableStream({ start: (c) => c.close() }),
        } as any);
        request.body!.getReader(); // lock the stream so it fails to serialize
        assertStringify(
          request,
          `new Request("https://ebay.com/",{method:"POST"})`,
        );
      });
  });

  describe("response", () => {
    it("empty", () => assertStringify(new Response(), `new Response`));
    it("status", () =>
      assertStringify(
        new Response(null, { status: 301 }),
        `new Response(null,{status:301})`,
      ));
    it("statusText", () =>
      assertStringify(
        new Response(null, { statusText: "Moved Permanently" }),
        `new Response(null,{statusText:"Moved Permanently"})`,
      ));
    it("headers", () => {
      const res = new Response(null, { headers: { a: "1", b: "2" } });
      assertStringify(res, `new Response(null,{headers:{a:"1",b:"2"}})`);

      assertStringify(
        { res: res, headers: res.headers },
        `{res:_.a=new Response(null,{headers:{a:"1",b:"2"}}),headers:_.a.headers}`,
      );
    });

    it("headers serialized before their response", () => {
      const res = new Response(null, { headers: { a: "1", b: "2" } });
      assertStringify(
        { headers: res.headers, res },
        `{headers:_.a=new Headers({a:"1",b:"2"}),res:new Response(null,{headers:_.a})}`,
      );
    });

    shouldTestRequestAndResponse &&
      it("unserializable body falls back to null", () => {
        // A locked body stream cannot be serialized; unlike Request, Response
        // already falls back to `null` as the first arg, staying valid JS.
        const response = new Response(
          new ReadableStream({ start: (c) => c.close() }),
          { status: 201 },
        );
        response.body!.getReader(); // lock the stream so it fails to serialize
        assertStringify(response, `new Response(null,{status:201})`);
      });

    shouldTestRequestAndResponse &&
      it("reports a locked body in debug", () => {
        const response = new Response(new ReadableStream());
        response.body!.getReader();
        assert.match(
          String(abortedStringifying([[1, {}, { response }]])),
          /\(reading response\.body\)\. The ReadableStream is locked .*`clone\(\)`/,
        );
      });

    shouldTestRequestAndResponse &&
      it("buffer", async () => {
        const serializer = assertSerializer();
        const response = new Response(new Int8Array([116, 101, 115, 116]));
        const [result] = await serializer.assertStringify(
          response,
          `new Response(new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}}))`,
          `_.a.f(_.b=new Uint8Array([116,101,115,116])),_.a.r()`,
        );

        assert.deepEqual(await consumeReader(result.body!.getReader()), {
          yielded: [new Uint8Array([116, 101, 115, 116])],
          errored: undefined,
          returned: undefined,
        });
      });

    it("ReadableStream string encoded", async () => {
      const serializer = assertSerializer();
      const encoder = new TextEncoder();
      const response = new Response(
        new ReadableStream({
          async start(ctrl) {
            ctrl.enqueue(encoder.encode("first "));
            await new Promise((r) => setTimeout(r, 0));
            ctrl.enqueue(encoder.encode("second "));
            await new Promise((r) => setTimeout(r, 0));
            ctrl.enqueue(encoder.encode("third"));
            ctrl.close();
          },
        }),
      );

      const [result] = await serializer.assertStringify(
        response,
        `new Response(new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}}))`,
        `_.a.f(_.b=new Uint8Array([102,105,114,115,116,32]))`,
        `_.a.f(_.c=new Uint8Array([115,101,99,111,110,100,32]))`,
        `_.a.f(_.d=new Uint8Array([116,104,105,114,100])),_.a.r()`,
      );

      assert.equal(await result.text(), "first second third");
    });

    shouldTestRequestAndResponse &&
      it("json", async () => {
        const serializer = assertSerializer();
        const response = new Response(JSON.stringify({ a: 1 }), {
          headers: { "content-type": "application/json" },
        });
        const [result] = await serializer.assertStringify(
          response,
          `new Response(new ReadableStream({start(c){(async(_,f,v,l,i,p=a=>l=new Promise((r,j)=>{f=_.r=r;_.j=j}),a=((_.f=v=>{f(v);a.push(p())}),[p()]))=>{for(i of a)v=await i,i==l?c.close():c.enqueue(v)})(_.a={}).catch(e=>c.error(e))}}),{headers:{"content-type":"application/json"}})`,
          `_.a.f(_.b=new Uint8Array([123,34,97,34,58,49,125])),_.a.r()`,
        );

        assert.deepEqual(await result.json(), { a: 1 });
      });
  });

  it("elides scopes that serialize no props", () => {
    // Empty slots fold into the next slot's skip count; the browser
    // creates (and initializes) scopes on demand.
    const scopes = assertStringifyScopes(
      [
        [1, {}, {}],
        [2, {}, { a: 1 }],
        [3, {}, { b: undefined }],
        [4, {}, { c: 3 }],
      ],
      `_=>[2,{a:1},1,{c:3}]`,
    );
    assert.equal(scopes.get(2)!.a, 1);
    assert.equal(scopes.get(4)!.c, 3);
    assert.equal(scopes.get(1), undefined);
    assert.equal(scopes.get(3), undefined);
  });

  it("steps back to a scope flushed after a higher one", () => {
    // The skip is a signed delta, so flushes need not ascend.
    const scopes = assertStringifyScopes(
      [
        [3, {}, { a: 1 }],
        [1, {}, { b: 2 }],
      ],
      `_=>[3,{a:1},-3,{b:2}]`,
    );
    assert.deepEqual(scopes.get(3), { a: 1 });
    assert.deepEqual(scopes.get(1), { b: 2 });
  });

  it("steps back to a scope that flushes twice in one payload", () => {
    const scopes = assertStringifyScopes(
      [
        [1, {}, { a: 1 }],
        [2, {}, { b: 2 }],
        [1, {}, { c: 3 }],
      ],
      `_=>[1,{a:1},{b:2},-2,{c:3}]`,
    );
    assert.deepEqual(scopes.get(1), { a: 1, c: 3 });
    assert.deepEqual(scopes.get(2), { b: 2 });
  });

  it("skips the payload entirely when every scope is empty", () => {
    const serializer = new SerializerState();
    const boundary = {
      aborted: false,
      abort() {},
    } as any as Boundary;
    assert.equal(stringifyScopes(serializer, [[1, {}, {}]], boundary), "");
  });

  it("handles very large scope flushes within call argument limits", () => {
    const serializer = new SerializerState();
    const boundary = {
      aborted: false,
      abort() {},
    } as any as Boundary;
    const flushes: [number, object, object][] = [];
    for (let i = 1; i <= 25000; i++) {
      flushes.push([i, {}, { i }]);
    }

    // A data-only payload returns its scopes as an array literal (no call
    // arguments involved), so even huge flushes stay within engine
    // argument limits.
    const partials = runInThisContext(
      stringifyScopes(serializer, flushes, boundary),
    )(() => {});
    assert.ok(Array.isArray(partials));
    assert.equal(partials[0], 1);
    assert.equal(partials.length, 25001);
  });

  it("skips the `name` id, which the serialize context cannot reassign", () => {
    // The 909,070th id would otherwise spell `name`.
    const serializer = new SerializerState();
    const { scopes, apply } = createSerializeContext();
    const boundary = {
      aborted: false,
      abort() {},
    } as any as Boundary;
    let payload = "";
    for (let remaining = 909_070; remaining > 0; remaining -= 50_000) {
      const objs = Array.from(
        { length: Math.min(remaining, 50_000) },
        () => ({}),
      );
      payload = stringifyScopes(
        serializer,
        [[1, {}, { value: objs.flatMap((obj) => [obj, obj]) }]],
        boundary,
      );
    }
    apply(payload);
    const value = scopes.get(1)!.value as object[];
    assert.equal(value.at(-1), value.at(-2));
  });

  describe("patch flushes", () => {
    it("keeps markup in fetched strings and escapes inline strings", () => {
      const value = '</script>\n<"\\\r\u2028\u2029\ud800';
      assert.equal(
        stringifyScopes(
          new PatchSerializerState(),
          [[1, {}, { value }]],
          patchBoundary(),
        ),
        '{value:"</script>\\n<\\"\\\\\\r\\u2028\\u2029\\ud800"}',
      );
      assertStringify(
        value,
        '"\\x3C/script>\\n\\x3C\\"\\\\\\r\\u2028\\u2029\\ud800"',
      );
    });

    it("serializes a scope run bare", () => {
      assert.equal(
        stringifyScopes(
          new PatchSerializerState(),
          [[1, {}, { value: 1 }]],
          patchBoundary(),
        ),
        `{value:1}`,
      );
    });

    it("assigns on the built tree and yields it", () => {
      const err = new Error("boom") as Error & { cause: unknown };
      const wrapper = { err };
      err.cause = wrapper;
      assert.equal(
        stringifyScopes(
          new PatchSerializerState(),
          [[1, {}, { value: { wrapper } }]],
          patchBoundary(),
        ),
        `[{value:{wrapper:_.a={err:_.b=new Error("boom")}}},_.b.cause=_.a][0]`,
      );
    });
  });
});

// The round-trip gate every `assertStringify` leans on: a built-in that lost
// or changed its contents must not pass as the value that went in.
describe("assertIsDeepSubset", () => {
  const rejects = (subset: unknown, superset: unknown) =>
    assert.throws(() => assertIsDeepSubset(subset, superset));

  it("compares collection contents, not just the constructor", () => {
    rejects(new Set(), new Set(["a"]));
    rejects(new Set(["b"]), new Set(["a"]));
    rejects(new Map(), new Map([["a", 1]]));
    rejects(new Map([["a", 2]]), new Map([["a", 1]]));
    rejects(new URLSearchParams(), new URLSearchParams("a=1"));
    rejects(new Headers(), new Headers({ a: "1" }));
    assertIsDeepSubset(new Set(["a"]), new Set(["a"]));
    assertIsDeepSubset(new Map([["a", 1]]), new Map([["a", 1]]));
  });

  it("compares the opaque scalars by value", () => {
    rejects(new Date(0), new Date(1));
    rejects(new URL("https://a.example/"), new URL("https://b.example/"));
    assertIsDeepSubset(new Date(1), new Date(1));
    assertIsDeepSubset(
      new URL("https://a.example/"),
      new URL("https://a.example/"),
    );
  });
});

// Minimal stand-in for the browser's per render serialize context: a
// callable that resolves scopes by id (optionally invoking a registered
// factory), applies scopes arrays with adopt-or-merge semantics, and carries
// reference bindings/registry as properties.
function createSerializeContext(ctx: Record<PropertyKey, unknown> = {}) {
  const scopes = new Map<number, Record<PropertyKey, unknown>>();
  const context = Object.assign(
    (data: number | unknown[], registryId?: string) => {
      if (typeof data === "number") {
        let scope = scopes.get(data);
        if (!scope) scopes.set(data, (scope = {}));
        return registryId
          ? (
              (context as Record<string, any>)._[registryId] as (
                scope: unknown,
              ) => unknown
            )(scope)
          : scope;
      }

      let id = data[0] as number;
      for (let i = 1; i < data.length; i++) {
        const item = data[i];
        if (typeof item === "number") {
          id += item;
        } else {
          const scope = scopes.get(id);
          if (scope) {
            Object.assign(scope, item);
          } else {
            scopes.set(id, item as Record<PropertyKey, unknown>);
          }
          id++;
        }
      }
    },
    ctx,
  );

  return {
    context,
    scopes,
    apply(payload: string) {
      // A payload may be empty when every scope was elided.
      if (!payload) return;
      // Call-form payloads end in `,0`, so only return-form payloads can
      // produce an array here.
      const result = runInThisContext(payload)(context);
      if (Array.isArray(result)) context(result);
      return result;
    },
  };
}

function assertSerializer(ctx: Record<PropertyKey, unknown> = {}) {
  const serializer = new SerializerState();
  const { context, scopes, apply } = createSerializeContext(ctx);
  let scopeId = 0;

  return {
    get<T = any>(key: string) {
      return (context as Record<PropertyKey, unknown>)[key] as T;
    },
    assertStringify<T>(
      val: T,
      first: string,
      ...flushes: string[]
    ): [T] | Promise<[T]> {
      const createDeferred = () => {
        let resolve!: () => void;
        let reject!: (err: unknown) => void;
        const promise = new Promise<void>((res, rej) => {
          resolve = res;
          reject = rej;
        });
        return Object.assign(promise, { resolve, reject });
      };

      let promiseIndex = 0;
      const promises: ReturnType<typeof createDeferred>[] = [];
      const boundary = {
        aborted: false,
        startAsync() {
          promises.push(createDeferred());
        },
        endAsync() {
          promises[promiseIndex++].resolve();
        },
        abort() {},
      } as any as Boundary;

      const id = ++scopeId;
      const actual = stringifyScopes(
        serializer,
        [[id, {}, { value: val }]],
        boundary,
      );
      assert.equal(normalizePayload(actual), first);
      apply(actual);
      const result = scopes.get(id)?.value as T;
      assertIsDeepSubset(result, val);

      if (flushes.length) {
        return (async () => {
          let promiseIndex = 0;
          for (const flush of flushes) {
            await promises[promiseIndex++];
            let actual = stringifyScopes(serializer, [], boundary);
            let written = normalizePayload(actual);
            apply(actual);
            // Node decides when a body stream's last read settles, so the
            // flush's calls may end with the async work after the one it awaited.
            while (written !== flush && flush.startsWith(written + ",")) {
              await promises[promiseIndex++];
              actual = stringifyScopes(serializer, [], boundary);
              written += "," + normalizePayload(actual);
              apply(actual);
            }
            assert.equal(written, flush);
          }

          return [result];
        })();
      } else {
        return [result];
      }
    },
  };
}

function assertStringify(
  val: unknown,
  serialized: string,
  ctx?: Record<PropertyKey, unknown>,
) {
  assertSerializer(ctx).assertStringify(val, serialized);
}

function serialize(val: unknown) {
  const boundary = {
    aborted: false,
    abort() {},
  } as any as Boundary;
  return normalizePayload(
    stringifyScopes(new SerializerState(), [[1, {}, { value: val }]], boundary),
  );
}

function deserialize<T>(val: T): T {
  const { scopes, apply } = createSerializeContext({});
  const boundary = {
    aborted: false,
    abort() {},
  } as any as Boundary;
  apply(
    stringifyScopes(new SerializerState(), [[1, {}, { value: val }]], boundary),
  );
  return scopes.get(1)?.value as T;
}

function assertStringifyScopes(
  flushes: ScopeFlush[],
  serialized: string,
  ctx?: Record<PropertyKey, unknown>,
) {
  const { scopes, apply } = createSerializeContext(ctx);
  const serializer = new SerializerState();
  const boundary = {
    aborted: false,
    state: {},
    abort() {},
  } as any as Boundary;
  const actual = stringifyScopes(serializer, flushes, boundary);
  assert.equal(actual, serialized);
  apply(actual);
  return scopes;
}

// Strips the production payload framing (`_=>[id,{value:X}]`,
// `_=>(_([id,{value:X}]),EXTRAS,0)` or `_=>(EXTRAS,0)`) so expectations
// only encode the serialization of the value under test.
function normalizePayload(actual: string) {
  if (!actual) return "";
  let value = "";
  let extras = "";
  let m = actual.match(/^(?:_|\(_,\$\))=>\[\d+,\{(?:value:([\s\S]*))?\}\]$/);
  if (m) {
    value = m[1] || "";
  } else if (
    (m = actual.match(
      /^(?:_|\(_,\$\))=>\(_\(\[\d+,\{(?:value:([\s\S]*))?\}\]\),([\s\S]*),0\)$/,
    ))
  ) {
    value = m[1] || "";
    extras = m[2];
  } else if ((m = actual.match(/^(?:_|\(_,\$\))=>\(([\s\S]*),0\)$/))) {
    extras = m[1];
  } else {
    assert.fail(`unexpected payload form: ${actual}`);
  }

  return value && extras ? value + "," + extras : value + extras;
}

function assertIsDeepSubset(
  subset: unknown,
  superset: unknown,
  accessor: string = "",
  seen = new Set<unknown>(),
) {
  if (Object.is(subset, superset)) return;

  if (typeof subset === "symbol") {
    assertEqualAtAccessor(String(subset), String(superset), accessor);
    return;
  }

  if (typeof subset === "function") {
    assertEqualAtAccessor(String(subset), String(superset), accessor);
    assertIsDeepSubset(subset(), (superset as any)(), `${accessor}()`, seen);
    return;
  }

  if (typeof subset !== "object" || subset === null) {
    assertEqualAtAccessor(subset, superset, accessor);
    return;
  }

  if (seen.has(subset)) return;
  seen.add(subset);

  // Classified by prototype so an own `constructor` property on either
  // side cannot change the comparison.
  const aConstructor =
    Object.getPrototypeOf(subset)?.constructor?.name || "Null Prototype";
  const bConstructor =
    Object.getPrototypeOf(superset as object)?.constructor?.name ||
    "Null Prototype";
  assert.equal(
    aConstructor,
    bConstructor,
    `${aConstructor} !== ${bConstructor} at ${accessor}`,
  );

  if (aConstructor === "Promise") {
    (subset as Promise<unknown>).catch(() => {});
  }

  // These keep their state internal, so `Reflect.ownKeys` is empty for them
  // and the walk below would accept any two values of the same class.
  switch (aConstructor) {
    case "Map":
    case "Set":
    case "Headers":
    case "FormData":
    case "URLSearchParams": {
      const subsetEntries = [...(subset as Iterable<unknown>)];
      const supersetEntries = [...(superset as Iterable<unknown>)];
      assertEqualAtAccessor(
        subsetEntries.length,
        supersetEntries.length,
        `${accessor} size`,
      );
      for (let i = 0; i < subsetEntries.length; i++) {
        assertIsDeepSubset(
          subsetEntries[i],
          supersetEntries[i],
          `${accessor}[${i}]`,
          seen,
        );
      }
      return;
    }
    case "Date":
      assertEqualAtAccessor(+(subset as Date), +(superset as Date), accessor);
      return;
    case "URL":
      assertEqualAtAccessor(String(subset), String(superset), accessor);
      return;
  }

  for (const key of Reflect.ownKeys(subset)) {
    switch (key) {
      case "stack":
        break;
      case "length":
        assert.equal(
          (subset as any).length <= (superset as any).length,
          true,
          `${accessor} length mismatch: ${(subset as any).length} > ${(superset as any).length}`,
        );
        break;
      case Symbol.iterator: {
        assert.equal(
          hasSymbolIterator(superset),
          true,
          `${accessor}[Symbol.iterator]`,
        );
        const subsetArr = [...(subset as Iterable<unknown>)];
        const superSetArr = [...(superset as Iterable<unknown>)];
        for (let i = 0; i < subsetArr.length; i++) {
          assertIsDeepSubset(
            subsetArr[i],
            superSetArr[i],
            `${accessor}[${i}]`,
            seen,
          );
        }
        break;
      }
      default:
        if (typeof key !== "symbol") {
          assertIsDeepSubset(
            (subset as any)[key],
            (superset as any)[key],
            `${accessor}.${key}`,
            seen,
          );
        }
        break;
    }
  }
}

function createPaddedMap() {
  const map = new Map<unknown, unknown>();
  for (let i = 0; i < 25; i++) {
    map.set(i.toString(36), i);
  }

  return map;
}

function assertEqualAtAccessor<T>(
  a: unknown,
  b: T,
  accessor: string | number,
): asserts a is T {
  assert.deepEqual(a, b, `${inspect(a)} !== ${inspect(b)} at ${accessor}`);
}

async function consumeIterator(
  iter: AsyncIterator<unknown> | Iterator<unknown>,
) {
  const yielded: unknown[] = [];
  let errored: unknown = undefined;
  let returned: unknown = undefined;

  while (true) {
    try {
      const next = await iter.next();
      if (next.done) {
        returned = next.value;
        break;
      }
      yielded.push(next.value);
    } catch (err) {
      errored = err;
      break;
    }
  }

  return { yielded, errored, returned };
}

async function consumeReader(reader: ReadableStreamDefaultReader) {
  const yielded: unknown[] = [];
  let errored: unknown = undefined;
  let returned: unknown = undefined;

  while (true) {
    try {
      const next = await reader.read();
      if (next.done) {
        returned = next.value;
        break;
      }
      yielded.push(next.value);
    } catch (err) {
      errored = err;
      break;
    }
  }

  return { yielded, errored, returned };
}

function hasSymbolIterator(
  value: unknown,
): value is { [Symbol.iterator](): IterableIterator<unknown> } {
  return Symbol.iterator in (value as any);
}

function tick() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function abortingBoundary() {
  const aborted: unknown[] = [];
  return {
    aborted,
    boundary: {
      aborted: false,
      abort(err: unknown) {
        aborted.push(err);
      },
      startAsync() {},
      endAsync() {},
    } as any as Boundary,
  };
}

function abortedStringifying(scopes: ScopeFlush[]) {
  const serializer = new SerializerState();
  let aborted: unknown;
  const boundary = {
    aborted: false,
    abort(err: unknown) {
      aborted = err;
    },
  } as any as Boundary;
  stringifyScopes(serializer, scopes, boundary);
  return (aborted as Error)?.message;
}

function patchBoundary() {
  return {
    signal: { aborted: false },
    state: { patchTreeNodes: new Set() },
  } as any as Boundary;
}
