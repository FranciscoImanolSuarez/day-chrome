export class ChromeStorageService {
  async get<T>(key: string): Promise<T | null> {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      try {
        const result = await chrome.storage.sync.get([key]);
        return result[key] || null;
      } catch (error) {
        console.error('Chrome storage get error:', error);
        return null;
      }
    }
    return null;
  }

  async set<T>(key: string, value: T): Promise<void> {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      try {
        await chrome.storage.sync.set({ [key]: value });
      } catch (error) {
        console.error('Chrome storage set error:', error);
      }
    }
  }
}
