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

/** The build number is the time of the build, in seconds since 1970. */
export function builtAt(info: BuildInfo): Date {
  return new Date(Number(info.number) * 1000);
}

export function shortCommit(info: BuildInfo): string {
  return info.commit.slice(0, 7);
}
