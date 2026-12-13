const activeLocks = new Set<string>();

/** Coordinate body scroll locking when multiple overlays are open. */
export function setScrollLock(owner: string, locked: boolean) {
  if (locked) {
    activeLocks.add(owner);
  } else {
    activeLocks.delete(owner);
  }

  if (typeof document !== 'undefined') {
    document.body.style.overflow = activeLocks.size > 0 ? 'hidden' : '';
  }
}