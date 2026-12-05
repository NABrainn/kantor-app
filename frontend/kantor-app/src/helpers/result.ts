export type Ok<T> = {
  readonly ok: true;
  readonly err: undefined;
  readonly value: T;
};
export type Err<E> = {
  readonly ok: false;
  readonly err: E;
  readonly value: undefined;
};
export type Result<T, E> = Ok<T> | Err<E>;

type Handlers<T, E> = {
  readonly ok: (value: T) => void;
  readonly err: (err: E) => void;
};

export const match = <T, E>(result: Result<T, E>, handlers: Handlers<T, E>): T | E => {
  if (result.ok) {
    handlers.ok(result.value);
    return result.value;
  } else {
    handlers.err(result.err);
    return result.err;
  }
};

export const ok = <T>(value: T): Ok<T> =>
  ({
    ok: true,
    err: undefined,
    value,
  }) as const;

export const err = <E>(err: E): Err<E> =>
  ({
    ok: false,
    err,
    value: undefined,
  }) as const;
