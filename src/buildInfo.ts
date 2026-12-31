/** What the pipeline built into the app. The native side reads it from the signed app and passes it in. */
export type BuildInfo = {
  version: string;
  number: string;
  commit: string;
};

/** Only the pipeline passes a commit. */
export function isLocal(info: BuildInfo): boolean {
  return info.commit === '';
}

/**
 * The build number is the time of the build, in seconds since 1970. Anything that isn't 10 digits is
 * some other kind of number, like the 1 of a local build, so it has no time.
 */
export function builtAt(info: BuildInfo): Date | undefined {
  if (!/^\d{10}$/.test(info.number)) {
    return undefined;
  }
  return new Date(Number(info.number) * 1000);
}

export function shortCommit(info: BuildInfo): string {
  return info.commit.slice(0, 7);
}

/** One line to paste into a bug report. It has the whole commit, because the screen only shows the start. */
export function summary(info: BuildInfo): string {
  return `${info.version} (${info.number}) ${info.commit}`;
}
