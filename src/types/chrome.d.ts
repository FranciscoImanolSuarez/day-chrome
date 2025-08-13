
// Chrome extension API type definitions
declare namespace chrome {
  namespace storage {
    namespace sync {
      function get(keys?: string | string[] | object): Promise<any>;
      function set(items: object): Promise<void>;
    }
  }
}

// Make chrome available globally
declare const chrome: typeof chrome | undefined;
