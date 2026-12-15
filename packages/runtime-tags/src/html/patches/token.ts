import { rawShells, shellCount } from "./shells";

// The token starts with the registry size × 2 + mode, followed by delta indices (0)
// or a bitmap (1). Requested shells follow held shells so the budget drops them first.
const TOKEN_BUDGET = 1024;
let registry: { size: number; ids: string[]; at: Map<string, number> };
function shellRegistry() {
  if (registry?.size !== shellCount) {
    const ids = Object.keys(rawShells).sort();
    registry = {
      size: shellCount,
      ids,
      at: new Map(ids.map(toIndexEntry)),
    };
  }
  return registry;
}
function toIndexEntry(id: string, i: number): [string, number] {
  return [id, i];
}
function pushVarint(bytes: number[], n: number) {
  for (; n > 127; n >>>= 7) bytes.push((n & 127) | 128);
  bytes.push(n);
}
export function encodeShellToken(shells: Map<string, boolean>) {
  const { size, at } = shellRegistry();
  const bits = new Uint8Array((size * 2 + 7) >> 3);
  let used = 0;
  for (const [id, held] of shells) {
    const index = at.get(id)! + (held ? 0 : size);
    bits[index >> 3] |= 1 << (index & 7);
    used = Math.max(used, (index >> 3) + 1);
  }
  return encodeBitmap(size, bits.subarray(0, used));
}

export function encodeBitmap(size: number, bits: Uint8Array) {
  const bytes: number[] = [];
  pushVarint(bytes, size * 2);
  // Base64 grows bytes by a third; the token ends at the last delta that fits.
  const limit = (TOKEN_BUDGET * 3) >> 2;
  const header = bytes.length;
  let end = header;
  for (
    let byte = 0, prev = -1;
    byte < bits.length && end === bytes.length;
    byte++
  ) {
    for (let bit = 0; bits[byte] >> bit; bit++) {
      if (bits[byte] & (1 << bit)) {
        const index = byte * 8 + bit;
        pushVarint(bytes, index - prev - 1);
        prev = index;
        if (bytes.length > limit) break;
        end = bytes.length;
      }
    }
  }
  // A sparse bitmap can exceed the argument limit. Only copy one that wins.
  if (header + bits.length < end) {
    bytes[0] |= 1;
    bytes.length = header;
    bytes.push(...bits);
  } else {
    bytes.length = end;
  }
  return btoa(String.fromCharCode(...bytes)).replace(/=+$/, "");
}
// A bad token (unparsable, or naming another registry) holds nothing: the
// header is the client's, so a bad one costs it shells, never the render.
export function decodeShellToken(token: string) {
  const { size, ids } = shellRegistry();
  let bytes: string;
  try {
    bytes = atob(token);
  } catch {
    return;
  }
  let i = 0;
  const next = () => {
    let n = 0;
    for (let shift = 0, byte = 128; byte & 128; shift += 7) {
      byte = bytes.charCodeAt(i++);
      n += (byte & 127) << shift;
    }
    return n;
  };
  const head = next();
  if (head >> 1 !== size) return;
  const shells = new Map<string, boolean>();
  if (head & 1) {
    for (let index = 0; i < bytes.length; index += 8) {
      for (let byte = bytes.charCodeAt(i++), bit = 0; byte >> bit; bit++) {
        if ((byte >> bit) & 1 && !add(index + bit)) return;
      }
    }
  } else {
    for (let index = -1; i < bytes.length;) {
      index += next() + 1;
      if (!add(index)) return;
    }
  }
  return shells;

  function add(index: number) {
    if (index < 0 || index >= size * 2) return false;
    const held = index < size;
    shells.set(ids[held ? index : index - size], held);
    return true;
  }
}
