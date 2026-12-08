/* Shared static configuration. No payment service or credentials are used. */
(function () {
  "use strict";
  const defaults = { music: true, musicVol: 35, sfx: true, sfxVol: 65, voice: true, autoDemo: true, pronunciation: true, pronunciationVol: 85 };
  const colours = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "brown", "black", "cyan"];
  function preferences(saved) {
    const result = Object.assign({}, defaults);
    if (!saved || typeof saved !== "object") return result;
    Object.keys(defaults).forEach((key) => {
      if (typeof defaults[key] === "boolean" && typeof saved[key] === "boolean") result[key] = saved[key];
      if (typeof defaults[key] === "number" && Number.isFinite(saved[key])) result[key] = Math.max(0, Math.min(100, saved[key]));
    });
    return result;
  }
  function migrateProgress(data, languages) {
    if (!data || typeof data !== "object" || Array.isArray(data)) data = {};
    languages.forEach((lang) => {
      const entry = data[lang.code]; if (!entry || typeof entry !== "object") return;
      const done = {};
      Object.entries(entry.done || {}).forEach(([key, value]) => {
        const id = /^\d+$/.test(key) ? lang.legacyIds[Number(key)] : key;
        if (id && value && lang.lessons.some((l) => l.id === id)) done[id] = true;
      });
      const last = typeof entry.last === "number" ? lang.legacyIds[entry.last] : entry.last;
      data[lang.code] = { done, last: last || null };
    }); return data;
  }
  window.LittleHandsConfig = {
    defaults, preferences, migrateProgress, colours,
    payment: { qrImage: "assets/images/static-qrimage.png", upiId: "demo-upiid", enabled: true, demo: true }
  };
})();
