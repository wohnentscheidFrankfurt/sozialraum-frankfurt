// Overlay of the low flat roofs (docs/design.md, Overlays): row and ⓘ, points below zoom 15 and polygons from 15,
// tooltip rows, the two key rows, and the layer ROOF_FLAT in "Stadt".
import { test } from "../fixtures.mjs";
import { hoverAt } from "../helpers/layers.mjs";

const view = (page, zoom, [lat, lng] = [50.1127, 8.7254]) => page.evaluate(([z, la, ln]) => {
  APP.openTab("city");
  APP.map.setView([la, ln], z, { animate: false });
  APP.updateOverlays();
}, [zoom, lat, lng]);
const setOn = (page, on) => page.evaluate((v) => APP.setOverlay("flat_roofs", v), on);
// a point inside the largest roof (by bounding box) of a kind (counts 1 or 0), verified with APP.inPolygon
const pointIn = (page, counts) => page.evaluate((c) => {
  let best = null;
  for (const f of APP.data.flat_roofs.features) {
    if (f.properties.counts !== c) continue;
    const poly = f.geometry.type === "Polygon" ? f.geometry.coordinates : f.geometry.coordinates[0];
    const xs = poly[0].map((p) => p[0]), ys = poly[0].map((p) => p[1]);
    const size = (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys));
    if (!best || size > best.size) best = { f, size, xs, ys };
  }
  const [x0, x1] = [Math.min(...best.xs), Math.max(...best.xs)], [y0, y1] = [Math.min(...best.ys), Math.max(...best.ys)];
  for (let i = 1; i < 20; i++) for (let j = 1; j < 20; j++) {
    const lng = x0 + (x1 - x0) * i / 20, lat = y0 + (y1 - y0) * j / 20;
    // the mouse comes from 3 px beside the point: the point and its eight neighbours at about 8 m lie inside
    const d = 0.0001, around = [-d, 0, d].flatMap((a) => [-d, 0, d].map((b) => [lng + a, lat + b]));
    if (around.every(([x, y]) => APP.inPolygon(best.f.geometry, x, y))) return { point: [lat, lng], text: best.f.properties.text };
  }
  return null;
}, counts);
// roof paths in the DOM: the SVG pane of the overlays holds them, found by their class; casing and layer hold only
// counted roofs (the others stay in the payload, docs/design.md)
const roofPaths = (page) => page.evaluate(() => {
  const u = APP.overlays.flat_roofs, all = [...u.layer.getLayers(), ...u.casing.getLayers()];
  return { lines: document.querySelectorAll("path.flat-roof").length, notCounted: document.querySelectorAll("path.flat-roof-not").length,
    onlyCounted: all.length > 0 && all.every((l) => l.feature.properties.counts === 1),
    colour: u.layer.getLayers()[0]?.options.color,
    casing: u.casing.getLayers().length > 0 && APP.map.hasLayer(u.casing), layer: APP.map.hasLayer(u.layer) };
});
// roof points: one per counted roof, on the roof; their look; the key rows and whether they show dots
const roofPoints = (page) => page.evaluate(() => {
  const u = APP.overlays.flat_roofs, pts = u.points.getLayers(), feats = APP.data.flat_roofs.features;
  const o = pts[0]?.options || {};
  return { on: APP.map.hasLayer(u.points), count: pts.length, counted: feats.filter((f) => f.properties.counts === 1).length,
    notCountedInPayload: feats.filter((f) => f.properties.counts !== 1).length,
    onlyCounted: pts.every((l) => l.feature.properties.counts === 1),
    look: { radius: o.radius, weight: o.weight, fill: o.fillColor, ring: o.color },
    outside: pts.filter((l) => { const c = l.getLatLng(); return !APP.inPolygon(l.feature.geometry, c.lng, c.lat); }).length,
    keys: [...document.querySelectorAll(".legend-overlays .key-row")].map((r) => ({ text: r.textContent.trim(), dot: Boolean(r.querySelector(".key-swatch.key-dot")), note: r.classList.contains("note") })) };
});

test("every roof is a Polygon or MultiPolygon (the tooltip reads only those)", async ({ mapPage: page, check }) => {
  const types = await page.evaluate(() => [...new Set(APP.data.flat_roofs.features.map((f) => f.geometry.type))].sort());
  check(types.every((t) => t === "Polygon" || t === "MultiPolygon"), "geometry types: " + types.join());
});

test("row, ⓘ, off at start", async ({ mapPage: page, check }) => {
  await page.evaluate(() => APP.openTab("city"));
  const row = await page.evaluate(() => {
    const c = document.querySelector('#tab-city input[data-overlay="flat_roofs"]');
    if (!c) return null;
    const r = c.closest(".layer-row"), b = r.querySelector(".info-button");
    b.click();
    const info = document.getElementById("info-overlay-flat_roofs");
    return { title: APP.meta.ROOF_FLAT.title, label: r.textContent.trim(), checked: c.checked, open: !info.hidden, text: protocolText(info) };
  });
  check(row && row.label.startsWith(row.title), "overlay row: " + row?.label);
  check(row && !row.checked, "off at start");
  check(row && row.open && /Quelle/.test(row.text) && /Stand/.test(row.text) && /Regel/.test(row.text), "ⓘ holds Quelle, Stand, Regel: " + row?.text);
});

test("counted roofs only: points below zoom 15, polygons from 15, tooltip, one key row", async ({ mapPage: page, check }) => {
  // only the roofs on: the key then holds only their row
  await page.evaluate(() => { APP.setIndicator("OWN_PUBLIC"); for (const n of Object.keys(APP.overlays)) APP.setOverlay(n, false); });
  const want = await page.evaluate(() => [APP.data.overlays.flat_roofs.key]);
  check(await page.evaluate(() => !APP.overlays.flat_roofs.minZoom && !APP.overlays.flat_roofs.zoomNote), "the roofs have no minimum zoom and no zoom note");
  await setOn(page, true);
  for (const z of [11, 14]) {
    await view(page, z);
    const pts = await roofPoints(page), poly = await roofPaths(page);
    check(pts.on && pts.count === pts.counted && pts.onlyCounted && pts.notCountedInPayload > 0,
      `zoom ${z}: one point per counted roof, the others stay in the payload: ` + JSON.stringify({ ...pts, keys: undefined }));
    check(JSON.stringify(pts.look) === JSON.stringify({ radius: 2, weight: 0.75, fill: "#c51b7d", ring: "#ffffff" }), `zoom ${z}: magenta point, radius 2: ` + JSON.stringify(pts.look));
    check(pts.outside === 0, `zoom ${z}: every point lies on its roof: ${pts.outside} outside`);
    check(poly.lines === 0 && !poly.layer && !poly.casing, `zoom ${z}: no roof polygon: ` + JSON.stringify(poly));
    check(JSON.stringify(pts.keys.map((k) => k.text)) === JSON.stringify(want) && pts.keys.every((k) => k.dot && !k.note),
      `zoom ${z}: one key row with a dot, no zoom note: ` + JSON.stringify(pts.keys));
  }

  const counted = await pointIn(page, 1), not = await pointIn(page, 0);
  check(counted && not, "test points found");
  // the point pane lets the mouse through: the topmost element at a roof point is not in the pane roof-points
  await view(page, 14, counted.point);
  const through = await page.evaluate(([la, ln]) => {
    const pane = APP.map.getPane("roof-points"), p = APP.map.latLngToContainerPoint([la, ln]), r = APP.map.getContainer().getBoundingClientRect();
    const el = document.elementFromPoint(r.left + p.x, r.top + p.y);
    return { pane: Boolean(pane), inPane: pane ? pane.contains(el) : null, events: pane && getComputedStyle(pane).pointerEvents };
  }, counted.point);
  check(through.pane && !through.inPane && through.events === "none", "zoom 14: the point pane catches no pointer: " + JSON.stringify(through));
  const tip = await page.evaluate(() => APP.data.overlays.flat_roofs.tip);
  const low = await hoverAt(page, counted.point);
  check(!low.some((t) => t.includes(tip)), "zoom 14: no roof row in the tooltip: " + low.join(" | "));

  await view(page, 15, counted.point);
  const rows = await hoverAt(page, counted.point);
  check(rows.some((t) => t.includes(tip) && t.includes(counted.text)), `counted: tooltip holds "${tip}" and the text: ${rows.join(" | ")}`);
  const on = await roofPaths(page), pts = await roofPoints(page);
  check(on.lines > 0 && on.notCounted === 0 && on.onlyCounted && on.casing && on.layer && on.colour === "#c51b7d",
    "zoom 15 draws only counted roofs, magenta: " + JSON.stringify(on));
  check(!pts.on, "zoom 15 draws no points");
  await view(page, 15, not.point);
  const notRows = await hoverAt(page, not.point);
  check(!notRows.some((t) => t.includes(tip)), "not counted: no roof row in the tooltip: " + notRows.join(" | "));
  const keys = await page.evaluate(() => ({ rows: [...document.querySelectorAll(".legend-overlays .key-row")].map((r) => r.textContent.trim()),
    swatches: document.querySelectorAll(".legend-overlays .key-row .key-swatch:not(.key-dot)").length,
    dots: document.querySelectorAll(".legend-overlays .key-dot").length }));
  check(JSON.stringify(keys.rows) === JSON.stringify(want) && keys.swatches === 1 && keys.dots === 0, "zoom 15: one key row with the area swatch: " + JSON.stringify(keys));

  await view(page, 14, counted.point);
  const back = await roofPaths(page), backPts = await roofPoints(page);
  check(back.lines === 0 && !back.layer && !back.casing && backPts.on, "back at 14: polygons leave, points return: " + JSON.stringify(back));
  await setOn(page, false);
  const off = await roofPoints(page);
  check(!off.on && off.keys.length === 0, "off: no points, no key row: " + JSON.stringify(off));
});

test("layer ROOF_FLAT: legend note, city value, sum", async ({ mapPage: page, check }) => {
  await page.evaluate(() => { APP.setLevel("district"); APP.openTab("city"); APP.setIndicator("ROOF_FLAT"); });
  const got = await page.evaluate(() => {
    const m = APP.meta.ROOF_FLAT;
    const title = m.title;
    const label = document.querySelector('label[data-id="ROOF_FLAT"]');
    document.querySelector('.info-button[data-info="ROOF_FLAT"]').click();
    const info = document.getElementById("info-ROOF_FLAT");
    const out = { title, row: label && label.textContent.trim(), note: (APP.legendDiv.querySelector(".legend-note") || {}).textContent,
      expectedNote: m.legend_note, legend: APP.legendDiv.textContent, city: APP.valueText("ROOF_FLAT", APP.data.city_values.ROOF_FLAT),
      cityLine: APP.t("legend.city", { value: APP.valueText("ROOF_FLAT", APP.data.city_values.ROOF_FLAT) }),
      info: protocolText(info), dts: [...info.querySelectorAll("dt")].map((d) => d.textContent), calc: Object.fromEntries(APP.PROTOCOL).calc,
      area: m.calc_example && m.calc_example.area, sources: m.source.split(" · "), dates: m.as_of.split(" · ") };
    // the sum stands in the <dd> under its own label; its text ends with the last row: "~" + number, then the text
    const ex = m.calc_example, last = ex && ex.rows.at(-1);
    const dt = ex && [...info.querySelectorAll("dt")].find((d) => d.textContent === ex.label);
    out.sum = dt ? dt.nextElementSibling.textContent.trim() : "";
    out.lastRow = last ? (last.estimate ? "~" : "") + APP.format(last.number, last.decimals) + last.text : null;
    return out;
  });
  check(got.row && got.row.startsWith(got.title), "layer row in Stadt: " + got.row);
  check(got.expectedNote && got.note === got.expectedNote, "legend note: " + got.note);
  check(got.legend.includes(got.cityLine) && got.cityLine.includes(got.city), "legend shows Ganz Frankfurt with the city value: " + got.legend);
  check(got.sources.length === 3 && got.sources.every((s) => got.info.includes(s)) && got.dates.every((d) => got.info.includes(d)),
    "ⓘ names the three sources and both dates: " + got.info);
  check(got.area && got.dts.some((d) => d.startsWith(got.calc + " ") && d.includes(got.area)), "ⓘ labels the sum with the area: " + got.dts.join(" | "));
  check(got.lastRow && got.sum.endsWith(got.lastRow), `the sum ends in its last row "${got.lastRow}": ` + got.sum);
});
