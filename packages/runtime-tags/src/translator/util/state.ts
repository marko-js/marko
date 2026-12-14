import type { types as t } from "@marko/compiler";
import { getFile } from "@marko/compiler/babel-utils";

import type { Section } from "./sections";

/** One value per state, each typed by the accessor owning its index. */
export type States = unknown[];

/** The states of one kind of key, whose array each key copies from `template`. */
interface StateKind {
  count: number;
  template: States | undefined;
}

/** The file a compile works on, one for its analysis and one for each output:
 * the compiler declares these as it makes it. */
interface StateFile extends t.BabelFile {
  ___analysisStates: States | undefined;
  ___outputStates: States | undefined;
}

const getStateFile = getFile as () => StateFile;

// What one output builds stays in it: each output translates its own clone, and
// the analysis's pass has its own. Both go with the file they are on, so neither
// reaches the other: translate reads facts on what the analysis made.
const outputStateKind: StateKind = { count: 0, template: undefined };
const outputSectionStateKind: StateKind = { count: 0, template: undefined };
const analysisStateKind: StateKind = { count: 0, template: undefined };

// A value made from `init` the first time it is asked for, then the same one.
export function createOutputRecord<T extends {}>(init: () => T) {
  return createRecord(outputStateKind, getOutputStates, init);
}

export function createAnalysisRecord<T extends {}>(init: () => T) {
  return createRecord(analysisStateKind, getAnalysisStates, init);
}

export function createOutputSectionRecord<T extends {}>(
  init: (section: Section) => T,
) {
  const index = addState(outputSectionStateKind);
  return (section: Section) =>
    (getOutputSectionStates(section)[index] ??= init(section)) as T;
}

export function createOutputMap<K, V extends {} | null>() {
  return new StateMap<K, V>(outputStateKind, getOutputStates);
}

export function createAnalysisMap<K, V extends {} | null>() {
  return new StateMap<K, V>(analysisStateKind, getAnalysisStates);
}

export function createAnalysisSet<K>() {
  return new StateSet<K>(analysisStateKind, getAnalysisStates);
}

export function createAnalysisArray<T>() {
  return new StateArray<T>(analysisStateKind, getAnalysisStates);
}

export function createOutputSet<K>() {
  return new StateSet<K>(outputStateKind, getOutputStates);
}

export function createOutputArray<T>() {
  return new StateArray<T>(outputStateKind, getOutputStates);
}

export function createOutputSectionArray<T>() {
  return new SectionArray<T>(outputSectionStateKind, getOutputSectionStates);
}

// A count per key: `next` returns the count and adds one.
export function createAnalysisKeyedCounter() {
  return new KeyedCounter(analysisStateKind, getAnalysisStates);
}

export function createOutputKeyedCounter() {
  return new KeyedCounter(outputStateKind, getOutputStates);
}

export function createAnalysisCounter() {
  return new StateCounter(analysisStateKind, getAnalysisStates);
}

export function createOutputSectionCounter() {
  return new SectionCounter(outputSectionStateKind, getOutputSectionStates);
}

export function createOutputFlag() {
  return new StateFlag(outputStateKind, getOutputStates);
}

export function createAnalysisFlag() {
  return new StateFlag(analysisStateKind, getAnalysisStates);
}

// What one step writes for a later one to read, so made by neither `init` nor a read.
export function createOutputSectionValue<T>() {
  return new SectionValue<T>(outputSectionStateKind, getOutputSectionStates);
}

function getOutputStates() {
  return (getStateFile().___outputStates ??= createStates(outputStateKind));
}

function getAnalysisStates() {
  return (getStateFile().___analysisStates ??= createStates(analysisStateKind));
}

// A section holds the states of the output building it: only its program's
// translate asks, and none runs inside itself.
function getOutputSectionStates(section: Section) {
  return (section.outputStates ??= createStates(outputSectionStateKind));
}

function createRecord<T extends {}>(
  kind: StateKind,
  getStates: () => States,
  init: () => T,
) {
  const index = addState(kind);
  return () => (getStates()[index] ??= init()) as T;
}

// Each state is an index into its owner's array, so it dies with the owner instead
// of staying an entry of a module's `WeakMap`, which every mark-compact processes.
function addState(kind: StateKind) {
  return kind.count++;
}

// A key's states, each `undefined` until made: copies of one array, built by
// pushing once every state has registered as its module loaded, so all packed.
function createStates(kind: StateKind) {
  let { template } = kind;
  if (!template) {
    template = kind.template = [];
    while (template.length < kind.count) template.push(undefined);
  }
  return template.slice();
}

// The index of one state in the arrays `getStates` finds.
class StateAccessor<GetStates> {
  protected readonly index: number;
  protected readonly getStates: GetStates;
  constructor(kind: StateKind, getStates: GetStates) {
    this.index = addState(kind);
    this.getStates = getStates;
  }
}

// One class per shape of state, shared by every state of it: each method finds
// the current output's or analysis's state, making what it holds when first asked.
// Its values are never `undefined` (a missing answer is `null`), so a lookup alone
// tells whether a key is there.
export class StateMap<K, V extends {} | null> extends StateAccessor<
  () => States
> {
  get(key: K) {
    return this.map().get(key);
  }
  // The value at `key`, made from it by `init` when missing: one lookup on a hit.
  ensure(key: K, init: (key: K) => V) {
    const map = this.map();
    let value = map.get(key);
    if (value === undefined) map.set(key, (value = init(key)));
    return value;
  }
  set(key: K, value: V) {
    this.map().set(key, value);
    return this;
  }
  has(key: K) {
    return this.map().has(key);
  }
  delete(key: K) {
    return this.map().delete(key);
  }
  keys() {
    return this.map().keys();
  }
  [Symbol.iterator]() {
    return this.map()[Symbol.iterator]();
  }
  private map() {
    return (this.getStates()[this.index] ??= new Map<K, V>()) as Map<K, V>;
  }
}

export class StateSet<K> extends StateAccessor<() => States> {
  get size() {
    return this.set().size;
  }
  has(key: K) {
    return this.set().has(key);
  }
  // Whether `key` was missing, in one lookup.
  add(key: K) {
    const set = this.set();
    const size = set.size;
    return set.add(key).size !== size;
  }
  delete(key: K) {
    return this.set().delete(key);
  }
  [Symbol.iterator]() {
    return this.set()[Symbol.iterator]();
  }
  private set() {
    return (this.getStates()[this.index] ??= new Set<K>()) as Set<K>;
  }
}

export class StateArray<T> extends StateAccessor<() => States> {
  push(item: T) {
    this.array().push(item);
  }
  [Symbol.iterator]() {
    return this.array()[Symbol.iterator]();
  }
  private array() {
    return (this.getStates()[this.index] ??= []) as T[];
  }
}

export class SectionArray<T> extends StateAccessor<
  (section: Section) => States
> {
  push(section: Section, item: T) {
    this.get(section).push(item);
  }
  get(section: Section) {
    return (this.getStates(section)[this.index] ??= []) as T[];
  }
}

class StateCounter extends StateAccessor<() => States> {
  next() {
    const states = this.getStates();
    const count = (states[this.index] as number | undefined) ?? 0;
    states[this.index] = count + 1;
    return count;
  }
}

class SectionCounter extends StateAccessor<(section: Section) => States> {
  next(section: Section) {
    const states = this.getStates(section);
    const count = (states[this.index] as number | undefined) ?? 0;
    states[this.index] = count + 1;
    return count;
  }
}

class KeyedCounter extends StateAccessor<() => States> {
  next(key: string) {
    const counts = (this.getStates()[this.index] ??= new Map()) as Map<
      string,
      number
    >;
    const count = counts.get(key) ?? 0;
    counts.set(key, count + 1);
    return count;
  }
}

export class StateFlag extends StateAccessor<() => States> {
  enable() {
    this.getStates()[this.index] = 1;
  }
  enabled() {
    return this.getStates()[this.index] === 1;
  }
}

export class SectionValue<T> extends StateAccessor<
  (section: Section) => States
> {
  get(section: Section) {
    return this.getStates(section)[this.index] as T;
  }
  set(section: Section, value: T) {
    this.getStates(section)[this.index] = value;
  }
}
