import { test } from "node:test";
import assert from "node:assert/strict";
import {
  clockText,
  dateText,
  sanitizePreferences,
  providers,
  conditions,
  getDatum,
  compactText,
  defaultReadings,
  remainingMinutes,
  complicationLayout,
  defaults,
} from "../src/model.ts";
test("all 16 enabled-slot combinations pack symmetrically without overlap or lost identity", () => {
  for(let mask=0;mask<16;mask++) {
    const slots=defaults.slots.map((slot,id)=> mask & (1<<id) ? slot : {...slot,provider:"Blank" as const});
    const layout=complicationLayout(slots);
    assert.deepEqual(layout.map(p=>p.id),slots.map((s,id)=>s.provider === "Blank" ? -1 : id).filter(id=>id>=0));
    if(layout.length) assert.equal(layout.reduce((sum,p)=>sum+p.x+p.width/2,0)/layout.length,233);
    for(const p of layout) {
      assert.ok(p.y>=268);
      for(const x of [p.x,p.x+p.width]) for(const y of [p.y,p.y+64]) assert.ok(Math.hypot(x-233,y-233)<233);
      for(const q of layout.filter(q=>q.id!==p.id)) assert.ok(p.x+p.width<=q.x || q.x+q.width<=p.x || p.y+64<=q.y || q.y+64<=p.y);
    }
  }
});
test("missing, unavailable and stale readings do not reflow enabled slots", () => {
  const initial=complicationLayout(defaults.slots).map(({id,x,y,width})=>({id,x,y,width}));
  for(const condition of conditions) assert.deepEqual(complicationLayout(defaults.slots.map(s=>({...s,condition}))).map(({id,x,y,width})=>({id,x,y,width})),initial);
});
test("battery alert threshold is strictly below 15 and charging takes priority", () => {
  for (const [battery, state] of [[0,"critical"],[5,"critical"],[6,"low"],[14,"low"],[15,"normal"],[100,"normal"]] as const) {
    const slot = {provider:"Battery",condition:"Normal"} as const;
    assert.equal(getDatum(slot,new Date(),{...defaultReadings,battery}).batteryState,state);
    const charging = getDatum(slot,new Date(),{...defaultReadings,battery,charging:true});
    assert.equal(charging.batteryState,"charging");
    assert.match(charging.label,/charging/);
  }
  for (const condition of ["Stale","Missing data","Unavailable"] as const) {
    const data=getDatum({provider:"Battery",condition},new Date(),{...defaultReadings,battery:2,charging:true});
    assert.equal(data.batteryState,"unknown");
    assert.doesNotMatch(data.label,/charging/);
  }
  assert.equal(getDatum({provider:"Battery",condition:"Long value"},new Date(),{...defaultReadings,battery:2}).batteryState,"normal");
});
test("battery clamps fill and handles absent or long values", () => {
  for (const n of [-5, 0, 4, 20, 50, 100, 120]) {
    const d = getDatum({provider:"Battery",condition:"Normal"}, new Date(), {...defaultReadings,battery:n});
    assert.equal(d.range, Math.max(0,Math.min(100,n))/100);
  }
  assert.equal(getDatum({provider:"Battery",condition:"Missing data"},new Date()).range,undefined);
  assert.equal(getDatum({provider:"Battery",condition:"Long value"},new Date()).range,1);
});
test("only fresh provider alerts and walking states request motion", () => {
  const readings = {...defaultReadings,alert:true,walking:true};
  for (const condition of conditions) {
    const heart = getDatum({provider:"Heart rate",condition},new Date(),readings);
    const steps = getDatum({provider:"Steps",condition},new Date(),readings);
    const fresh = condition === "Normal" || condition === "Long value";
    assert.equal(heart.motion, fresh ? "heartbeat" : undefined);
    assert.equal(steps.motion, fresh ? "walking" : undefined);
  }
  assert.equal(getDatum({provider:"Heart rate",condition:"Normal"},new Date(),{...defaultReadings,bpm:190}).motion,undefined);
});
test("weather distinguishes six conditions and prayer countdown expires", () => {
  const icons = new Set();
  for (const weather of ["clear","cloudy","rain"] as const) for (const night of [false,true]) icons.add(getDatum({provider:"Weather",condition:"Normal"},new Date(),{...defaultReadings,weather,night}).icon);
  assert.equal(icons.size,6);
  assert.equal(remainingMinutes(120000,0),2);
  assert.equal(remainingMinutes(120000,60001),1);
  assert.equal(remainingMinutes(120000,130000),0);
  for (const provider of ["Prayer · next","Prayer · remaining"] as const) assert.equal(getDatum({provider,condition:"Normal"},new Date()).icon,"mosque");
});
test("midnight, noon, afternoon and day rollover", () => {
  for (const [hour, minute, expected, period] of [
    [0, 0, "12:00", "AM"],
    [12, 0, "12:00", "PM"],
    [23, 59, "11:59", "PM"],
    [11, 59, "11:59", "AM"],
  ] as const) {
    const date = new Date(2026, 9, 22, hour, minute);
    assert.deepEqual(clockText(date, "12h"), { time: expected, period });
    assert.equal(clockText(date, "24h").period, "");
  }
  const date = new Date(2026, 9, 22, 23, 59);
  date.setMinutes(60);
  assert.equal(clockText(date, "24h").time, "00:00");
  assert.equal(dateText(date, "en-GB"), "FRI, 23 OCT");
});
test("reference and long month labels stay compact in both locales", () => {
  assert.equal(dateText(new Date(2026, 9, 22), "en-GB"), "THU, 22 OCT");
  for (const locale of ["en-GB", "id-ID"] as const)
    for (let m = 0; m < 12; m++)
      assert.ok(dateText(new Date(2026, m, 30), locale).length <= 16);
});
test("corrupt and incomplete settings recover exactly four valid slots", () => {
  for (const raw of [
    null,
    42,
    [],
    { slots: [] },
    { slots: [null, { provider: "bad" }], accent: "neon", format: "invalid" },
  ]) {
    const p = sanitizePreferences(raw);
    assert.equal(p.slots.length, 4);
    assert.equal(p.accent, "orange");
    assert.ok(p.slots.every((s) => providers.includes(s.provider)));
  }
});
test("provider data covers every condition without false zero or overflow", () => {
  for (const provider of providers)
    for (const condition of conditions) {
      const data = getDatum({ provider, condition }, new Date(2026, 9, 22));
      assert.ok(compactText(data.text).length <= 8);
      if (provider === "Blank") assert.equal(data.text, "");
      else if (condition === "Missing data" || condition === "Unavailable")
        assert.equal(data.text, "—");
    }
});
