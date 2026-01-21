declare global {
  namespace JSX {
    // Fallback for editors/TS server states where React's JSX typings
    // aren't being picked up. Keeps TSX files type-checkable.
    interface IntrinsicAttributes {
      key?: any;
    }

    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

export {};
