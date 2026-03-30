const storageShim = {
  async get(key) {
    const val = localStorage.getItem("didi_" + key);
    if (val === null) throw new Error("Key not found");
    return { key, value: val };
  },
  async set(key, value) {
    localStorage.setItem("didi_" + key, value);
    return { key, value };
  },
  async delete(key) {
    localStorage.removeItem("didi_" + key);
    return { key, deleted: true };
  },
  async list(prefix) {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith("didi_" + (prefix || ""))) {
        keys.push(k.replace("didi_", ""));
      }
    }
    return { keys };
  },
};

if (typeof window !== "undefined") {
  window.storage = storageShim;
}

export default storageShim;
