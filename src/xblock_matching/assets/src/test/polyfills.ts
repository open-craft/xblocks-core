// jsdom does not implement matchMedia, which Paragon's useMediaQuery relies on.
if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: (query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// jsdom does not implement AnimationEvent, which causes React 18 to listen for
// webkitAnimationEnd instead of animationend and drops animationName in tests.
// Must run before react-dom is imported.
if (!window.AnimationEvent) {
  class AnimationEventPolyfill extends Event {
    readonly animationName: string;
    readonly elapsedTime: number;
    readonly pseudoElement: string;

    constructor(type: string, init: AnimationEventInit = {}) {
      super(type, init);
      this.animationName = init.animationName ?? '';
      this.elapsedTime = init.elapsedTime ?? 0;
      this.pseudoElement = init.pseudoElement ?? '';
    }
  }

  Object.defineProperty(window, 'AnimationEvent', {
    writable: true,
    configurable: true,
    value: AnimationEventPolyfill,
  });
}
