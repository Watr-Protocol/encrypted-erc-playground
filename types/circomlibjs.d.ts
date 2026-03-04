declare module "circomlibjs" {
  /**
   * Affine point on the underlying elliptic curve.
   * circomlibjs examples represent points as a tuple of two coordinates.
   */
  export type Point<T = bigint> = [T, T];
}

