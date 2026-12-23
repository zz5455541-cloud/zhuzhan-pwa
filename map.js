/* 逐站 v9 · 地图源、离线瓦片图层与线路示意图 */
(function (root) {
  'use strict';
  let hooks = {
    consented: () => { try { return root.localStorage.getItem('travel-app-consent') === '1'; } catch (_) { return false; } },
    trip: () => null, itineraryOrder: () => [], tileGet: async () => null
  };
  const BLANK_TILE = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  function mapCfg() { try { return { src: localStorage.getItem('travel-app-map-src') || 'osm', tk: localStorage.getItem('travel-app-map-tk') || '', tpl: localStorage.getItem('travel-app-map-tpl') || '' }; } catch (e) { return { src: 'osm', tk: '', tpl: '' }; } }
  function tileAttribution() {
    const cfg = mapCfg();
    if (cfg.src === 'tianditu') return '&copy; 天地图';
    if (cfg.src === 'custom') return '&copy; 底图服务商';
    return '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  }
  function tileLabelUrl(z, x, y) {
    if (!hooks.consented()) return '';
    const cfg = mapCfg();
    if (cfg.src === 'tianditu') {
      const s = '01234567'[Math.abs(x + y) % 8];
      return 'https://t' + s + '.tianditu.gov.cn/cva_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=cva&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX=' + z + '&TILEROW=' + y + '&TILECOL=' + x + '&tk=' + encodeURIComponent(cfg.tk || '');
    }
    return '';
  }
  function addLabelLayer(map, opts) {
    if (!map || !root.L) return null;
    if (!tileLabelUrl(1, 1, 1)) return null;
    const LabelLayer = root.L.TileLayer.extend({
      getTileUrl: function (coords) { return tileLabelUrl(coords.z, coords.x, coords.y); }
    });
    return new LabelLayer('', Object.assign({ subdomains: '01234567', maxZoom: 18 }, opts || {})).addTo(map);
  }
  function tileUrl(z, x, y) {
    if (!hooks.consented()) return BLANK_TILE;
    const cfg = mapCfg();
    if (cfg.src === 'tianditu') {
      const s = '01234567'[Math.abs(x + y) % 8];
      return 'https://t' + s + '.tianditu.gov.cn/vec_w/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=vec&STYLE=default&TILEMATRIXSET=w&FORMAT=tiles&TILEMATRIX=' + z + '&TILEROW=' + y + '&TILECOL=' + x + '&tk=' + encodeURIComponent(cfg.tk || '');
    }
    if (cfg.src === 'custom' && cfg.tpl) {
      return String(cfg.tpl).replace('{z}', z).replace('{x}', x).replace('{y}', y).replace('{s}', 'abc'[Math.abs(x + y) % 3]);
    }
    return 'https://tile.openstreetmap.org/' + z + '/' + x + '/' + y + '.png';
  }
  // ── 8.4.0 · 合规：离线线路示意图（Canvas，不含真实地图边界） ──
  function drawSchematic(canvas) {
    const TRIP = hooks.trip();
    const W = 900, H = 1200, pad = 60;
    canvas.width = W; canvas.height = H;
    const g = canvas.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#0f766e'; g.font = 'bold 26px sans-serif'; g.fillText(String(TRIP ? TRIP.name : '行程').slice(0, 24), pad, 52);
    g.fillStyle = '#6b7280'; g.font = '15px sans-serif'; g.fillText(new Date().toLocaleString(), pad, 76);
    const pts = [];
    try {
      hooks.itineraryOrder().forEach((o) => {
        if (!o.st.geo) return;
        const p = String(o.st.geo).split(',');
        const lng = Number(p[0]), lat = Number(p[1]);
        if (isFinite(lat) && isFinite(lng)) pts.push({ di: o.di, n: o.n, name: o.st.name, lat: lat, lng: lng });
      });
    } catch (e) { /* 忽略 */ }
    if (!pts.length) { g.fillStyle = '#9ca3af'; g.font = '18px sans-serif'; g.fillText('还没有坐标——联网后自动定位，或手动补坐标。', pad, 150); return; }
    let minLa = Math.min.apply(null, pts.map((p) => p.lat)), maxLa = Math.max.apply(null, pts.map((p) => p.lat));
    let minLo = Math.min.apply(null, pts.map((p) => p.lng)), maxLo = Math.max.apply(null, pts.map((p) => p.lng));
    if (maxLa - minLa < 0.01) { const mid = (maxLa + minLa) / 2; minLa = mid - 0.01; maxLa = mid + 0.01; }
    if (maxLo - minLo < 0.01) { const mid = (maxLo + minLo) / 2; minLo = mid - 0.01; maxLo = mid + 0.01; }
    const X = (lng) => pad + (lng - minLo) / (maxLo - minLo) * (W - 2 * pad);
    const Y = (lat) => H - pad - 90 - (lat - minLa) / (maxLa - minLa) * (H - 2 * pad - 110);
    const days = {};
    pts.forEach((p2) => { (days[p2.di] = days[p2.di] || []).push(p2); });
    const colors = ['#0f766e', '#2563eb', '#dc2626', '#9333ea', '#d97706', '#0891b2'];
    Object.keys(days).forEach((k, i2) => {
      const arr = days[k]; const col = colors[i2 % colors.length];
      g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
      arr.forEach((p3, i3) => { const x = X(p3.lng), y = Y(p3.lat); if (i3) g.lineTo(x, y); else g.moveTo(x, y); });
      g.stroke();
    });
    pts.forEach((p4) => {
      const x = X(p4.lng), y = Y(p4.lat);
      g.fillStyle = '#0f766e'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill();
      g.fillStyle = '#ffffff'; g.font = 'bold 12px sans-serif'; g.textAlign = 'center'; g.fillText(String(p4.n), x, y + 4);
      g.fillStyle = '#1f2937'; g.font = '11px sans-serif'; g.fillText(String(p4.name).slice(0, 10), x, Math.min(H - 36, y + 26));
    });
    g.fillStyle = '#9ca3af'; g.font = '12px sans-serif'; g.textAlign = 'left';
    g.fillText('逐站 · 线路示意图（不含真实地图边界，仅供行程参考）', pad, H - 20);
  }
  const api = { mapOptions: {}, BLANK_TILE, mapCfg, tileAttribution, tileUrl, CachedTileLayer:null, drawSchematic, init };
  let leaflet;
  function init(L, sources = {}) {
    hooks = Object.assign({}, hooks, sources);
    api.mapOptions = hooks.lowEnd ? {
      inertia:false, zoomAnimation:false, fadeAnimation:false, markerZoomAnimation:false
    } : {};
    if (!L || !L.TileLayer || leaflet === L) return api;
    leaflet = L;
    api.CachedTileLayer = L.TileLayer.extend({
      createTile: function (coords, done) {
        const tile = document.createElement('img');
        tile.alt = '';
        const key = coords.z + '/' + coords.x + '/' + coords.y;
        hooks.tileGet(key).then((blob) => {
          if (blob) {
            console.log('TILEHIT ' + key);
            const url = URL.createObjectURL(blob);
            const release = () => URL.revokeObjectURL(url);
            tile.addEventListener('load', release, {once:true});
            tile.addEventListener('error', release, {once:true});
            tile.src = url;
          } else {
            console.log('TILEMISS ' + key);
            tile.src = tileUrl(coords.z, coords.x, coords.y);
          }
        }).catch((e) => { console.log('TILEIDBERR ' + key + ' ' + e); tile.src = tileUrl(coords.z, coords.x, coords.y); });
        tile.onload = () => done(null, tile);
        tile.onerror = () => { console.log('TILEERR ' + key); if (this.options.onTileError) this.options.onTileError(); done(new Error('tile'), tile); };
        return tile;
      },
    });
    api.tileLabelUrl = tileLabelUrl;
    api.addLabelLayer = addLabelLayer;
    return api;
  }
  root.MapKit = api;
})(window);
