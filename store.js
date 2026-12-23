/* 逐站 v9 · IndexedDB 媒体存储与按键迁移 */
(function (root) {
  'use strict';
  let dbPromise = null;
  let wiping = false;
  function open() {
    if (wiping) return Promise.reject(new Error('正在清空本机数据'));
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!root.indexedDB) { reject(new Error('IndexedDB 不可用')); return; }
      let req;
      try { req = root.indexedDB.open('zhuzhan-v8', 2); } catch (e) { reject(e); return; }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv', {keyPath:'k'});
        if (!db.objectStoreNames.contains('media')) {
          const st = db.createObjectStore('media', { keyPath: 'id' });
          st.createIndex('tk', 'tk', { unique: false });
        }
      };
      let blocked = false;
      req.onsuccess = () => {
        const db = req.result;
        if (blocked) { db.close(); return; }
        db.onversionchange = () => { db.close(); dbPromise = null; };
        resolve(db);
      };
      req.onerror = () => reject(req.error || new Error('存储打开失败'));
      req.onblocked = () => { blocked = true; reject(new Error('存储升级被占用')); };
    });
    dbPromise.catch(() => { dbPromise = null; });
    return dbPromise;
  }
  function tx(mode, fn) {
    return open().then((db) => new Promise((resolve, reject) => {
      let t;
      try { t = db.transaction('media', mode); } catch (e) { reject(e); return; }
      const s = t.objectStore('media');
      let req;
      try { req = fn(s); } catch (e) { reject(e); return; }
      if (req && req.onsuccess !== undefined) {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('存储请求失败'));
      } else {
        resolve(req);
      }
      t.onerror = () => reject(t.error || new Error('存储事务失败'));
      t.onabort = () => reject(t.error || new Error('存储事务失败'));
    }));
  }
  // These legacy values are JSON. Never update or remove the old copy.
  const legacyKey = k => /^travel-app-(?:guide-cache$|health-|journal-|photo-idx-)/.test(k);
  function legacyValue(k) {
    if (!legacyKey(k)) return undefined;
    try {
      const raw = root.localStorage.getItem(k);
      return raw === null ? undefined : JSON.parse(raw);
    } catch (_) { return undefined; }
  }
  async function kvTransaction(mode, run) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('kv', mode);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(tx.error || new Error('存储事务失败'));
      try { run(tx.objectStore('kv'), value => { result = value; }); }
      catch (err) { tx.abort(); reject(err); }
    });
  }
  async function kvGet(k) {
    const migrate = legacyKey(k);
    let value, found = false;
    try {
      // A first read and its optional import share one transaction with no await
      // between them, so a concurrent save cannot be replaced by stale data.
      return await kvTransaction(migrate ? 'readwrite' : 'readonly', (store, done) => {
        const request = store.get(k);
        request.onsuccess = () => {
          const row = request.result;
          found = true;
          value = row ? row.v : legacyValue(k);
          if (!row && value !== undefined) store.put({k, v:value});
          done(value);
        };
      });
    } catch (error) {
      if (!migrate) throw error;
      return found ? value : legacyValue(k);
    }
  }
  const observers = new Set();
  function onKvChange(listener) {
    observers.add(listener);
    return () => observers.delete(listener);
  }
  function committed(key) {
    for (const listener of observers) {
      try { listener(key); } catch (_) { /* Do not turn a committed write into a failure. */ }
    }
  }
  // Backups must fail visibly on a database error. Read all keys in one
  // transaction, optionally replacing them and returning the undo image.
  async function kvSnapshot(keys, replacements) {
    const before = new Map();
    await kvTransaction(replacements ? 'readwrite' : 'readonly', store => {
      for (const k of keys) {
        const req = store.get(k);
        req.onsuccess = () => {
          const row = req.result;
          let value = row?.v;
          if (!row && legacyKey(k)) {
            try {
              const raw = root.localStorage.getItem(k);
              if (raw != null) value = JSON.parse(raw);
            } catch (_) { store.transaction.abort(); return; }
          }
          before.set(k, value);
        };
        if (replacements) {
          const v = replacements.get(k);
          store.put(v === undefined ? {k, deleted:true} : {k, v});
        }
      }
    });
    if (replacements) for (const k of before.keys()) committed(k);
    return before;
  }
  function kvSet(k, v) {
    return kvTransaction('readwrite', store => { store.put({k, v}); }).then(() => committed(k));
  }
  function kvDel(k) {
    return kvTransaction('readwrite', store => {
      // Keep a tombstone while the read-only legacy key still exists.
      if (legacyKey(k)) store.put({k, deleted:true});
      else store.delete(k);
    }).then(() => committed(k));
  }
  root.Store = {
    // 删除中的 versionchange 会关闭现有连接。阻止旧页面的异步回调再次建库。
    beginWipe() { wiping = true; },
    open, kvSnapshot, kvGet, kvSet, kvDel, onKvChange,
    put: (rec) => tx('readwrite', (s) => s.put(rec)),
    del: (id) => tx('readwrite', (s) => s.delete(id)),
    get: (id) => tx('readonly', (s) => s.get(id)),
    all: () => tx('readonly', (s) => s.getAll()),
  };
})(window);
