// Mount can be split into a lazy chunk separate from control flow. Keep
// its latch local so non-portal chunks can eliminate the read as well.
export let sharedMount: 1 | undefined;
export function enableSharedMount() {
  sharedMount = 1;
}
