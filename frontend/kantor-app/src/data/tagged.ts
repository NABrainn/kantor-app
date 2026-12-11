export type Tagged<T extends string = string> = {
  readonly kind: T;
};
