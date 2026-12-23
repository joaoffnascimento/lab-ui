/** A one-shot timer that can be held by several causes and goes on when all of them let go. */
export interface ICountdown {
  readonly hold: (cause: string) => void;
  readonly release: (cause: string) => void;
}

interface ICountdownState {
  remaining: number;
  startedAt: number;
  timer: ReturnType<typeof setTimeout> | undefined;
  readonly causes: Set<string>;
  readonly done: () => void;
}

function run(state: ICountdownState): void {
  state.startedAt = Date.now();
  state.timer = setTimeout(state.done, state.remaining);
}

function hold(state: ICountdownState, cause: string): void {
  if (state.causes.size === 0) {
    clearTimeout(state.timer);
    state.remaining -= Date.now() - state.startedAt;
  }
  state.causes.add(cause);
}

export function createCountdown(duration: number, done: () => void): ICountdown {
  const state: ICountdownState = { remaining: duration, startedAt: 0, timer: undefined, causes: new Set(), done };
  run(state);
  return {
    hold: (cause) => hold(state, cause),
    release: (cause) => {
      if (state.causes.delete(cause) && state.causes.size === 0) {
        run(state);
      }
    },
  };
}
