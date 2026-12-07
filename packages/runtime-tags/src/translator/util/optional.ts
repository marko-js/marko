export type Many<T> = [T, T, ...T[]];
export type OneMany<T> = T | Many<T>;
export type Opt<T> = undefined | OneMany<T>;
export type Compare<T> = (a: T, b: T) => number;

// A list only a `Sorted` instance wrote, so its lookups can binary search;
// `push`/`concat` results are not one, and one element has no order yet.
declare const kSorted: unique symbol;
export type SortedMany<T> = Many<T> & { readonly [kSorted]: true };
export type SortedOneMany<T> = T | SortedMany<T>;
export type SortedOpt<T> = undefined | SortedOneMany<T>;

export class Sorted<T> {
  public compare: Compare<T>;
  constructor(compare: Compare<T>) {
    this.compare = compare;
  }
  add<U extends NonNullable<T>>(data: SortedOpt<U>, item: U): SortedOneMany<U> {
    return data !== undefined
      ? Array.isArray(data)
        ? (addSorted(this.compare, data, item) as SortedMany<U>)
        : (joinRepeatable(this.compare, data, item) as SortedOneMany<U>)
      : item;
  }

  union<U extends NonNullable<T>>(
    a: SortedOpt<U>,
    b: SortedOpt<U>,
  ): SortedOpt<U> {
    if (a === undefined) return b;
    if (b === undefined) return a;
    if (Array.isArray(a)) {
      return Array.isArray(b)
        ? a === b
          ? a
          : (unionSorted(this.compare, a, b) as SortedOpt<U>)
        : (addSorted(this.compare, a, b) as SortedOneMany<U>);
    }
    return Array.isArray(b)
      ? (addSorted(this.compare, b, a) as SortedMany<U>)
      : (joinRepeatable(this.compare, b, a) as SortedOneMany<U>);
  }

  // Dropping items keeps the order; `data` itself when none drop, so `!==`
  // tells whether any did.
  filter<U extends NonNullable<T>>(
    data: SortedOpt<U>,
    cb: (item: U) => boolean,
  ): SortedOpt<U>;
  filter<U extends NonNullable<T>, C>(
    data: SortedOpt<U>,
    cb: (item: U, context: C) => boolean,
    context: C,
  ): SortedOpt<U>;
  filter<U extends NonNullable<T>, C>(
    data: SortedOpt<U>,
    cb: (item: U, context: C | undefined) => boolean,
    context?: C,
  ): SortedOpt<U> {
    if (!Array.isArray(data)) {
      return data !== undefined && cb(data, context) ? data : undefined;
    }
    for (let i = 0; i < data.length; i++) {
      if (!cb(data[i], context)) {
        const kept: U[] = [];
        for (let j = 0; j < i; j++) kept.push(data[j]);
        while (++i < data.length) {
          if (cb(data[i], context)) kept.push(data[i]);
        }
        return (kept.length > 1 ? kept : kept[0]) as SortedOpt<U>;
      }
    }
    return data;
  }

  // The items whose key is before `bound`, found by binary search: `key` must
  // not decrease along the order, by `compareKeys`. `data` itself when all are.
  leadingRun<U extends NonNullable<T>, K>(
    data: SortedOpt<U>,
    key: (item: U) => K,
    compareKeys: Compare<K>,
    bound: K,
  ): SortedOpt<U> {
    return Array.isArray(data)
      ? slice(data, 0, partitionPoint(data, key, compareKeys, bound))
      : data !== undefined && compareKeys(key(data), bound) < 0
        ? data
        : undefined;
  }

  // Calls `fn` with each run of items sharing a key, in order, galloping to its
  // end: `key` must not decrease along the order. One run is `data` itself.
  forEachRun<U extends NonNullable<T>, K>(
    data: SortedOpt<U>,
    key: (item: U) => K,
    compareKeys: Compare<K>,
    fn: (key: K, run: SortedOneMany<U>) => void,
  ) {
    if (!Array.isArray(data)) {
      if (data !== undefined) fn(key(data), data);
      return;
    }
    for (let start = 0, end; start < data.length; start = end) {
      const runKey = key(data[start]);
      end = gallop(data, start + 1, key, compareKeys, runKey);
      fn(runKey, slice(data, start, end)!);
    }
  }

  // `forEachRun` threading an accumulator: `fn` returns the next one.
  reduceRuns<U extends NonNullable<T>, K, R>(
    data: SortedOpt<U>,
    key: (item: U) => K,
    compareKeys: Compare<K>,
    fn: (acc: R, key: K, run: SortedOneMany<U>) => R,
    initial: R,
  ): R;
  reduceRuns<U extends NonNullable<T>, K, R, C>(
    data: SortedOpt<U>,
    key: (item: U) => K,
    compareKeys: Compare<K>,
    fn: (acc: R, key: K, run: SortedOneMany<U>, context: C) => R,
    initial: R,
    context: C,
  ): R;
  reduceRuns<U extends NonNullable<T>, K, R, C>(
    data: SortedOpt<U>,
    key: (item: U) => K,
    compareKeys: Compare<K>,
    fn: (acc: R, key: K, run: SortedOneMany<U>, context: C | undefined) => R,
    initial: R,
    context?: C,
  ): R {
    if (!Array.isArray(data)) {
      return data !== undefined
        ? fn(initial, key(data), data, context)
        : initial;
    }
    let acc = initial;
    for (let start = 0, end; start < data.length; start = end) {
      const runKey = key(data[start]);
      end = gallop(data, start + 1, key, compareKeys, runKey);
      acc = fn(acc, runKey, slice(data, start, end)!, context);
    }
    return acc;
  }

  has<U extends NonNullable<T>>(data: SortedOpt<U>, item: U): boolean {
    return this.findIndex(data, item) !== -1;
  }
  findIndex<U extends NonNullable<T>>(data: SortedOpt<U>, item: U) {
    if (data !== undefined) {
      if (Array.isArray(data)) {
        return findIndexSorted(this.compare, data, item);
      } else if (this.compare(data, item) === 0) {
        return 0;
      }
    }

    return -1;
  }
  // Whether any item is in both, by a merge walk, or by walking the shorter and
  // searching the longer when it is much longer.
  intersects<U extends NonNullable<T>>(a: SortedOpt<U>, b: SortedOpt<U>) {
    if (a === undefined || b === undefined) return false;
    if (!Array.isArray(a)) return this.findIndex(b, a) !== -1;
    if (!Array.isArray(b)) return this.findIndex(a, b) !== -1;
    const long = a.length < b.length ? b : a;
    const short = long === a ? b : a;
    if (isMuchLonger(long, short)) {
      for (let i = 0, j = 0; i < short.length && j < long.length; i++) {
        const found = findIndexSortedFrom(
          this.compare,
          long,
          j,
          short[i],
          short.length - i,
        );
        if (found >= 0) return true;
        j = ~found;
      }
    } else {
      for (let i = 0, j = 0; i < a.length && j < b.length;) {
        const delta = this.compare(a[i], b[j]);
        if (!delta) return true;
        if (delta < 0) i++;
        else j++;
      }
    }
    return false;
  }
  // Items of `a` not in `b`, walking as `intersects` does; `a` itself when none
  // drop.
  difference<U extends NonNullable<T>>(
    a: SortedOpt<U>,
    b: SortedOpt<U>,
  ): SortedOpt<U> {
    if (a === undefined || b === undefined) return a;
    if (!Array.isArray(a)) return this.findIndex(b, a) === -1 ? a : undefined;
    if (!Array.isArray(b)) {
      const index = findIndexSorted(this.compare, a, b);
      if (index === -1) return a;
      if (a.length === 2) return a[1 - index];
      const len = a.length - 1;
      const result = new Array(len) as SortedMany<U>;
      for (let i = 0; i < index; i++) result[i] = a[i];
      for (let i = index; i < len; i++) result[i] = a[i + 1];
      return result;
    }
    return differenceSorted(this.compare, a, b) as SortedOpt<U>;
  }
  // Whether every item of `subset` is in `superset`, walking as `intersects` does.
  isSuperset<U extends NonNullable<T>>(
    superset: SortedOpt<U>,
    subset: SortedOpt<U>,
  ) {
    if (subset === undefined) {
      return true;
    }

    if (!Array.isArray(subset)) {
      return this.findIndex(superset, subset) !== -1;
    }

    if (!Array.isArray(superset) || subset.length > superset.length) {
      return false;
    }

    if (!isMuchLonger(superset, subset)) {
      let i = 0;
      for (let j = 0; i < subset.length && j < superset.length; j++) {
        const delta = this.compare(superset[j], subset[i]);
        if (delta > 0) return false;
        if (delta === 0) i++;
      }
      return i === subset.length;
    }

    for (let i = 0, j = 0; i < subset.length; i++) {
      const found = findIndexSortedFrom(
        this.compare,
        superset,
        j,
        subset[i],
        subset.length - i,
      );
      if (found < 0) return false;
      j = found + 1;
    }

    return true;
  }
}

export function push<T>(data: Opt<T>, item: T): OneMany<T> {
  if (data !== undefined) {
    if (Array.isArray(data)) {
      data.push(item);
      return data;
    }

    return [data, item];
  }

  return item;
}

export function concat<T>(a: Opt<T>, b: Opt<T>): Opt<T> {
  if (a !== undefined) {
    if (b !== undefined) {
      if (Array.isArray(a)) {
        return a.concat(b) as Many<T>;
      } else if (Array.isArray(b)) {
        return [a, ...b];
      } else {
        return [a, b];
      }
    }
    return a;
  }
  return b;
}

export function size<T>(data: Opt<T>) {
  return data !== undefined ? (Array.isArray(data) ? data.length : 1) : 0;
}

export function filter<T>(data: Opt<T>, cb: (item: T) => boolean): Opt<T> {
  if (data !== undefined) {
    if (Array.isArray(data)) {
      const len = data.length;
      let result: Opt<T>;
      let i = 0;

      while (i < len) {
        let item = data[i++];

        if (cb(item)) {
          result = item;

          while (i < len) {
            item = data[i++];

            if (cb(item)) {
              result = [result, item];

              while (i < len) {
                item = data[i++];

                if (cb(item)) {
                  result.push(item);
                }
              }

              return result;
            }
          }

          return result;
        }
      }

      return result;
    }

    if (cb(data)) {
      return data;
    }
  }
}

// The callback takes `context` after the item, so it needs no closure.
export function forEach<T>(data: Opt<T>, cb: (item: T) => void): void;
export function forEach<T, C>(
  data: Opt<T>,
  cb: (item: T, context: C) => void,
  context: C,
): void;
export function forEach<T, C>(
  data: Opt<T>,
  cb: (item: T, context: C | undefined) => void,
  context?: C,
): void {
  if (data !== undefined) {
    if (Array.isArray(data)) {
      for (const item of data) {
        cb(item, context);
      }
    } else {
      cb(data, context);
    }
  }
}

export function fromIter<T>(data: Iterable<T>) {
  let one: T | undefined;
  let many: Many<T> | undefined;
  // Items are never falsy, so `one`/`many` truthiness distinguishes unset from set.
  for (const item of data) {
    if (many) {
      many.push(item);
    } else if (one) {
      many = [one, item];
    } else {
      one = item;
    }
  }

  return many || one;
}

export function find<T>(
  data: Opt<T>,
  cb: (item: T, index: number) => boolean,
): Opt<T> {
  if (data !== undefined) {
    if (Array.isArray(data)) {
      return data.find(cb);
    }

    if (cb(data, 0)) {
      return data;
    }
  }
}

export function some<T>(data: Opt<T>, cb: (item: T) => unknown): boolean;
export function some<T, C>(
  data: Opt<T>,
  cb: (item: T, context: C) => unknown,
  context: C,
): boolean;
export function some<T, C>(
  data: Opt<T>,
  cb: (item: T, context: C | undefined) => unknown,
  context?: C,
): boolean {
  if (Array.isArray(data)) {
    for (const item of data) {
      if (cb(item, context)) return true;
    }
    return false;
  }
  return data !== undefined && !!cb(data, context);
}

// Whether an unsorted list holds `item`; a `Sorted` instance's `has` searches its own lists.
export function includes<T>(data: Opt<T>, item: T): boolean {
  return Array.isArray(data) ? data.includes(item) : data === item;
}

export function every<T>(data: Opt<T>, cb: (item: T) => boolean): boolean;
export function every<T, C>(
  data: Opt<T>,
  cb: (item: T, context: C) => boolean,
  context: C,
): boolean;
export function every<T, C>(
  data: Opt<T>,
  cb: (item: T, context: C | undefined) => boolean,
  context?: C,
): boolean {
  if (Array.isArray(data)) {
    for (const item of data) {
      if (!cb(item, context)) return false;
    }
    return true;
  }
  return data === undefined || cb(data, context);
}

export function reduce<T, R>(
  data: Opt<T>,
  cb: (acc: R | undefined, item: T) => R | undefined,
): R | undefined;
export function reduce<T, R>(
  data: Opt<T>,
  cb: (acc: R, item: T) => R,
  initial: R,
): R;
export function reduce<T, R, C>(
  data: Opt<T>,
  cb: (acc: R, item: T, context: C) => R,
  initial: R,
  context: C,
): R;
export function reduce<T, R, C>(
  data: Opt<T>,
  cb: (acc: R | undefined, item: T, context: C | undefined) => R | undefined,
  initial?: R,
  context?: C,
): R | undefined {
  if (Array.isArray(data)) {
    let acc = initial;
    for (let i = 0, len = data.length; i < len; i++) {
      acc = cb(acc, data[i], context);
    }
    return acc;
  }
  return data !== undefined ? cb(initial, data, context) : initial;
}

// `reduce` until the callback returns `undefined`, which it then returns.
export function reduceWhile<T, R>(
  data: Opt<T>,
  cb: (acc: R, item: T) => R | undefined,
  initial: R,
): R | undefined {
  if (Array.isArray(data)) {
    let acc = initial;
    for (let i = 0, len = data.length; i < len; i++) {
      const next = cb(acc, data[i]);
      if (next === undefined) return next;
      acc = next;
    }
    return acc;
  }
  return data !== undefined ? cb(initial, data) : initial;
}

export function toArray<T, R>(
  data: Opt<T>,
  cb: (item: T, index: number) => R,
): R[] {
  return data !== undefined
    ? Array.isArray(data)
      ? data.map(cb)
      : [cb(data, 0)]
    : [];
}

export function mapToString<T>(
  data: Opt<T>,
  sep: string,
  cb: (item: T, index: number) => string,
): string {
  if (data !== undefined) {
    if (Array.isArray(data)) {
      let str = "";
      let curSep = "";
      for (let i = 0; i < data.length; i++) {
        str += curSep + cb(data[i], i);
        curSep = sep;
      }
      return str;
    }

    return cb(data, 0);
  }
  return "";
}

export function findIndexSorted<T>(
  compare: Compare<T>,
  data: T[],
  item: T,
): number {
  const index = searchSorted(compare, data, item);
  return index < 0 ? -1 : index;
}

// The index of the item equal to `item`, or `~` the index it would go at.
export function searchSorted<T>(
  compare: Compare<T>,
  data: T[],
  item: T,
): number {
  let max = data.length;
  let pos = 0;

  while (pos < max) {
    const mid = (pos + max) >>> 1;
    const compareResult = compare(data[mid], item);
    if (compareResult === 0) return mid;
    if (compareResult > 0) max = mid;
    else pos = mid + 1;
  }

  return ~pos;
}

export function addSorted<T, U extends T[]>(
  compare: Compare<T>,
  data: U,
  item: T,
): U {
  let pos = searchSorted(compare, data, item);
  if (pos >= 0) return data;
  pos = ~pos;

  const len = data.length;
  const result = new Array(len + 1) as U;
  for (let i = 0; i < pos; i++) {
    result[i] = data[i];
  }

  result[pos] = item;
  while (pos < len) {
    result[pos + 1] = data[pos++];
  }

  return result;
}

// The first index whose item's key is not before `bound`, by binary search.
function partitionPoint<T, K>(
  data: T[],
  key: (item: T) => K,
  compareKeys: Compare<K>,
  bound: K,
) {
  let max = data.length;
  let pos = 0;

  while (pos < max) {
    const mid = (pos + max) >>> 1;
    if (compareKeys(key(data[mid]), bound) < 0) pos = mid + 1;
    else max = mid;
  }

  return pos;
}

// The first index from `start` whose item's key is past `bound`, probing 1, 2,
// 4, … items on, so a point `k` items on costs about 2·log2(k) key reads.
function gallop<T, K>(
  data: T[],
  start: number,
  key: (item: T) => K,
  compareKeys: Compare<K>,
  bound: K,
) {
  let pos = start;
  let max = start;
  for (
    let step = 1;
    max < data.length && compareKeys(key(data[max]), bound) <= 0;
    step *= 2
  ) {
    pos = max + 1;
    max += step;
  }
  if (max > data.length) max = data.length;

  while (pos < max) {
    const mid = (pos + max) >>> 1;
    if (compareKeys(key(data[mid]), bound) <= 0) pos = mid + 1;
    else max = mid;
  }

  return pos;
}

// The index from `start` of the item equal to `item`, or `~` the index it would
// take, galloping as `gallop` does but stopping at an equal item.
function findIndexSortedFrom<T>(
  compare: Compare<T>,
  data: T[],
  start: number,
  item: T,
  left: number,
) {
  let pos = start;
  let max = start;
  // With `left` items to find, the next is about `rest / left` on: galloping costs
  // 2·log2 of that and binary searching the rest log2(rest), so few far ones skip it.
  if (left * left < data.length - start) {
    max = data.length;
  } else {
    for (let step = 1; max < data.length; step *= 2) {
      const compareResult = compare(data[max], item);
      if (compareResult === 0) return max;
      if (compareResult > 0) break;
      pos = max + 1;
      max += step;
    }
    if (max > data.length) max = data.length;
  }

  while (pos < max) {
    const mid = (pos + max) >>> 1;
    const compareResult = compare(data[mid], item);
    if (compareResult === 0) return mid;
    if (compareResult > 0) max = mid;
    else pos = mid + 1;
  }

  return ~pos;
}

// Items `start` up to `end` in the list's shape: the list itself when whole.
function slice<T>(
  data: SortedMany<T>,
  start: number,
  end: number,
): SortedOpt<T> {
  return end - start > 1
    ? end - start === data.length
      ? data
      : (data.slice(start, end) as SortedMany<T>)
    : end > start
      ? data[start]
      : undefined;
}

// Walks `a` stepping through `b`, or walks the shorter and searches the longer
// when it is much longer; `a` itself when none drop.
function differenceSorted<T>(compare: Compare<T>, a: Many<T>, b: Many<T>) {
  if (isMuchLonger(a, b)) {
    let kept: T[] | undefined;
    let from = 0;
    for (let j = 0, i = 0; j < b.length && i < a.length; j++) {
      const found = findIndexSortedFrom(compare, a, i, b[j], b.length - j);
      if (found >= 0) {
        if (kept) {
          while (from < found) kept.push(a[from++]);
        } else {
          kept = a.slice(0, found);
        }
        from = i = found + 1;
      } else {
        i = ~found;
      }
    }
    if (!kept) return a;
    while (from < a.length) kept.push(a[from++]);
    return kept;
  }
  let result: Opt<T>;
  if (isMuchLonger(b, a)) {
    for (let i = 0, j = 0; i < a.length; i++) {
      const found = findIndexSortedFrom(compare, b, j, a[i], a.length - i);
      if (found < 0) result = push(result, a[i]);
      j = found < 0 ? ~found : found + 1;
    }
  } else {
    for (let i = 0, j = 0; i < a.length; i++) {
      let delta = -1;
      while (j < b.length && (delta = compare(b[j], a[i])) < 0) j++;
      if (delta) result = push(result, a[i]);
    }
  }
  return size(result) === a.length ? a : result;
}

// Walks the shorter and searches the longer when it is much longer, copying the
// longer's items between; `a`'s item wins a tie, and a side holding the other is
// the union itself.
function unionSorted<T>(compare: Compare<T>, a: Many<T>, b: Many<T>): Many<T> {
  const long = a.length < b.length ? b : a;
  const short = long === a ? b : a;
  if (!isMuchLonger(long, short)) return unionSortedRepeatable(compare, a, b);
  const result = [] as unknown as Many<T>;
  let from = 0;
  let holdsShort = true;

  for (let i = 0; i < short.length; i++) {
    const item = short[i];
    const found = findIndexSortedFrom(
      compare,
      long,
      from,
      item,
      short.length - i,
    );
    holdsShort &&= found >= 0 && (long === a || long[found] === item);
    const end = found < 0 ? ~found : found;
    while (from < end) result.push(long[from++]);
    if (found >= 0) {
      result.push(long === a ? long[from] : item);
      from++;
    } else {
      result.push(item);
    }
  }

  while (from < long.length) result.push(long[from++]);

  return holdsShort ? long : result;
}

function unionSortedRepeatable<T>(
  compare: Compare<T>,
  a: Many<T>,
  b: Many<T>,
): Many<T> {
  const aLen = a.length;
  const bLen = b.length;
  const result = [] as unknown as Many<T>;
  let aIndex = 0;
  let bIndex = 0;
  let aOnly = false;
  let bOnly = false;

  while (aIndex < aLen && bIndex < bLen) {
    const aValue = a[aIndex];
    const bValue = b[bIndex];
    const delta = compare(aValue, bValue);
    if (delta === 0) {
      aOnly ||= aValue !== bValue;
      aIndex++;
      bIndex++;
      result.push(aValue);
    } else if (delta < 0) {
      aOnly = true;
      aIndex++;
      result.push(aValue);
    } else {
      bOnly = true;
      bIndex++;
      result.push(bValue);
    }
  }

  // A side holding the other is the union itself; `a`'s item wins a tie.
  if (!bOnly && bIndex === bLen) return a;
  if (!aOnly && aIndex === aLen) return b;

  while (aIndex < aLen) {
    result.push(a[aIndex++]);
  }

  while (bIndex < bLen) {
    result.push(b[bIndex++]);
  }

  return result;
}

// Searching the longer list beats a merge walk once it holds 4 times the
// shorter's items, as measured on the translator's lists.
function isMuchLonger(long: unknown[], short: unknown[]) {
  return long.length >= 4 * short.length;
}

function joinRepeatable<T>(compare: Compare<T>, a: T, b: T): OneMany<T> {
  const compareResult = compare(a, b);
  return compareResult === 0 ? a : compareResult < 0 ? [a, b] : [b, a];
}

export function at<T>(data: Opt<T>, index: number): T | undefined {
  return Array.isArray(data) ? data[index] : index ? undefined : data;
}

export function first<T>(data: OneMany<T>): T {
  return Array.isArray(data) ? data[0] : data;
}

export function last<T>(data: OneMany<T>): T {
  return Array.isArray(data) ? data[data.length - 1] : data;
}

// Everything after the first item, in the same shape.
export function rest<T>(data: OneMany<T>): Opt<T> {
  return Array.isArray(data)
    ? data.length === 2
      ? data[1]
      : (data.slice(1) as Opt<T>)
    : undefined;
}
