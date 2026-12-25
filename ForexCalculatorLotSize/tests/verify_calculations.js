'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.resolve(__dirname, '..');
const TWR = require(path.join(rootDir, 'shared', 'calculator-config.js'));

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log('PASS:', name);
}

test('All 26 instruments are defined in INSTRUMENT_GROUPS and INSTRUMENTS', () => {
  const grouped = TWR.INSTRUMENT_GROUPS.reduce((acc, g) => acc.concat(g.pairs), []);
  assert.strictEqual(grouped.length, 26);
  assert.strictEqual(Object.keys(TWR.INSTRUMENTS).length, 26);
  for (const pair of grouped) {
    const meta = TWR.INSTRUMENTS[pair];
    assert.ok(meta, `Missing metadata for ${pair}`);
    assert.ok(meta.contractSize > 0, `Invalid contractSize for ${pair}`);
    assert.ok(meta.pipSize > 0, `Invalid pipSize for ${pair}`);
    if (meta.quoteType === 'USD') {
      const expectedPipVal = Number((meta.contractSize * meta.pipSize).toFixed(6));
      assert.strictEqual(expectedPipVal, meta.pipVal, `pipVal mismatch for ${pair}`);
    }
  }
});

test('Balance-ratio EUR/USD $1,000 example', () => {
  const r = TWR.calculateBalancePosition({
    pair: 'EUR/USD',
    account: 1000,
    entry: 1.0850,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(r.error, undefined);
  assert.strictEqual(r.lots, 0.1);
  assert.strictEqual(TWR.formatUnits(r.lots, r.meta), '10,000 units');
  assert.strictEqual(Number(r.slPrice.toFixed(4)), 1.08);
  assert.strictEqual(Number(r.tpPrice.toFixed(4)), 1.095);
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 50);
  assert.strictEqual(Number(r.rewardUsd.toFixed(2)), 100);
  assert.strictEqual(r.minLotClamped, false);
});

test('Balance-ratio Gold XAU/USD $5,000 uses 100 oz contract size', () => {
  const r = TWR.calculateBalancePosition({
    pair: 'XAU/USD',
    account: 5000,
    entry: 2650,
    slPips: 30,
    tpPips: 60,
    dir: 'buy'
  });
  assert.strictEqual(r.lots, 0.5);
  assert.strictEqual(TWR.formatUnits(r.lots, r.meta), '50 oz');
  assert.strictEqual(Number(r.slPrice.toFixed(2)), 2647);
  assert.strictEqual(Number(r.tpPrice.toFixed(2)), 2656);
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 150);
});

test('Balance-ratio BTC/USD $5,000 uses 1 BTC contract size without rounding 0.5 to 1', () => {
  const r = TWR.calculateBalancePosition({
    pair: 'BTC/USD',
    account: 5000,
    entry: 95000,
    slPips: 500,
    tpPips: 1000,
    dir: 'sell'
  });
  assert.strictEqual(r.lots, 0.5);
  assert.strictEqual(TWR.formatUnits(r.lots, r.meta), '0.5 BTC');
  assert.strictEqual(Number(r.slPrice.toFixed(2)), 95500);
  assert.strictEqual(Number(r.tpPrice.toFixed(2)), 94000);
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 250);
});

test('Balance-ratio small balance ($50) clamps to 0.01 and aligns risk to 0.01 lots', () => {
  const r = TWR.calculateBalancePosition({
    pair: 'EUR/USD',
    account: 50,
    entry: 1.0850,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(r.lots, 0.01);
  assert.strictEqual(r.minLotClamped, true);
  assert.strictEqual(TWR.formatUnits(r.lots, r.meta), '1,000 units');
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 5);
  assert.strictEqual(Number(r.riskPct.toFixed(1)), 10);
});

test('Risk-percentage standard $10,000 at 1% risk', () => {
  const r = TWR.calculateRiskPosition({
    pair: 'EUR/USD',
    balance: 10000,
    riskPct: 1,
    entry: 1.0850,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(r.lots, 0.2);
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 100);
  assert.strictEqual(Number(r.riskPct.toFixed(2)), 1);
  assert.strictEqual(r.minLotClamped, false);
});

test('Risk-percentage floors >= 0.01 lots so actual risk stays within target', () => {
  const r = TWR.calculateRiskPosition({
    pair: 'EUR/USD',
    balance: 10000,
    riskPct: 1,
    entry: 1.0850,
    slPips: 35,
    tpPips: 70,
    dir: 'buy'
  });
  assert.strictEqual(r.lots, 0.28);
  assert.ok(r.riskUsd <= r.targetRiskUsd);
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 98);
  assert.strictEqual(Number(r.riskPct.toFixed(2)), 0.98);
});

test('Risk-percentage small balance ($50) clamps to 0.01 and reports true 10% risk', () => {
  const r = TWR.calculateRiskPosition({
    pair: 'EUR/USD',
    balance: 50,
    riskPct: 1,
    entry: 1.0850,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(r.lots, 0.01);
  assert.strictEqual(r.minLotClamped, true);
  assert.strictEqual(Number(r.targetRiskUsd.toFixed(2)), 0.5);
  assert.strictEqual(Number(r.riskUsd.toFixed(2)), 5);
  assert.strictEqual(Number(r.riskPct.toFixed(2)), 10);
});

test('USD_BASE pairs compute dynamic pip value from live entry price', () => {
  const pipJpy = TWR.getPipValuePerLot('USD/JPY', 152.5);
  assert.strictEqual(Number(pipJpy.toFixed(4)), Number((1000 / 152.5).toFixed(4)));
  const pipCad = TWR.getPipValuePerLot('USD/CAD', 1.4);
  assert.strictEqual(Number(pipCad.toFixed(4)), Number((10 / 1.4).toFixed(4)));
});

test('Validation blocks negative inputs, sub-0.1% risk, and <= 0 SL/TP prices', () => {
  assert.ok(TWR.calculateBalancePosition({ pair: 'EUR/USD', account: -100, entry: 1.085, slPips: 50, tpPips: 100, dir: 'buy' }).error);
  assert.ok(TWR.calculateBalancePosition({ pair: 'EUR/USD', account: 1000, entry: 1.085, slPips: 20000, tpPips: 100, dir: 'buy' }).error);
  assert.ok(TWR.calculateRiskPosition({ pair: 'EUR/USD', balance: 1000, riskPct: 0.05, entry: 1.085, slPips: 50, tpPips: 100, dir: 'buy' }).error);
  assert.ok(TWR.calculateRiskPosition({ pair: 'EUR/USD', balance: 1000, riskPct: 1, entry: 1.085, slPips: 50, tpPips: 20000, dir: 'sell' }).error);
});

test('Auto SL & TP calculator derives SL/TP prices and lots from balance & entry', () => {
  const eurBuy = TWR.calculateAutoTargets({
    pair: 'EUR/USD',
    balance: 1000,
    entry: 1.085,
    riskPct: 2,
    rrRatio: 2,
    dir: 'buy'
  });
  assert.strictEqual(eurBuy.error, undefined);
  assert.strictEqual(eurBuy.lots, 0.1);
  assert.strictEqual(eurBuy.slPips, 20);
  assert.strictEqual(eurBuy.tpPips, 40);
  assert.strictEqual(Number(eurBuy.slPrice.toFixed(4)), 1.083);
  assert.strictEqual(Number(eurBuy.tpPrice.toFixed(4)), 1.089);
  assert.strictEqual(Number(eurBuy.riskUsd.toFixed(2)), 20);
  assert.strictEqual(Number(eurBuy.rewardUsd.toFixed(2)), 40);

  const goldSell = TWR.calculateAutoTargets({
    pair: 'XAU/USD',
    balance: 5000,
    entry: 2650,
    riskPct: 2,
    rrRatio: 2,
    dir: 'sell'
  });
  assert.strictEqual(goldSell.lots, 0.5);
  assert.strictEqual(goldSell.slPips, 20);
  assert.strictEqual(goldSell.tpPips, 40);
  assert.strictEqual(Number(goldSell.slPrice.toFixed(2)), 2652);
  assert.strictEqual(Number(goldSell.tpPrice.toFixed(2)), 2646);

  const smallBal = TWR.calculateAutoTargets({
    pair: 'EUR/USD',
    balance: 50,
    entry: 1.085,
    riskPct: 2,
    rrRatio: 2,
    dir: 'buy'
  });
  assert.strictEqual(smallBal.minLotClamped, true);
  assert.strictEqual(smallBal.lots, 0.01);
  assert.strictEqual(smallBal.slPips, 10);
  assert.strictEqual(Number(smallBal.slPrice.toFixed(4)), 1.084);
  assert.strictEqual(Number(smallBal.tpPrice.toFixed(4)), 1.087);

  assert.ok(TWR.calculateAutoTargets({ pair: 'EUR/USD', balance: 0, entry: 1.085 }).error);
  assert.ok(TWR.calculateAutoTargets({ pair: 'EUR/USD', balance: 1000, entry: 0.001, riskPct: 50, rrRatio: 2, dir: 'buy' }).error);
});

test('Risk calculator By Price mode computes pips, lots, and validates Buy/Sell levels', () => {
  const buy = TWR.calculateRiskPositionByPrice({
    pair: 'EUR/USD',
    balance: 10000,
    riskPct: 1,
    entry: 1.085,
    slPrice: 1.08,
    tpPrice: 1.095,
    dir: 'buy'
  });
  assert.strictEqual(buy.error, undefined);
  assert.strictEqual(Number(buy.slPips.toFixed(2)), 50);
  assert.strictEqual(Number(buy.tpPips.toFixed(2)), 100);
  assert.strictEqual(buy.lots, 0.2);
  assert.strictEqual(Number(buy.riskUsd.toFixed(2)), 100);
  assert.strictEqual(Number(buy.rewardUsd.toFixed(2)), 200);

  const sellGold = TWR.calculateRiskPositionByPrice({
    pair: 'XAU/USD',
    balance: 5000,
    riskPct: 2,
    entry: 2650,
    slPrice: 2655,
    tpPrice: 2640,
    dir: 'sell'
  });
  assert.strictEqual(sellGold.error, undefined);
  assert.strictEqual(Number(sellGold.slPips.toFixed(2)), 50);
  assert.strictEqual(Number(sellGold.tpPips.toFixed(2)), 100);
  assert.strictEqual(sellGold.lots, 0.2);
  assert.strictEqual(Number(sellGold.riskUsd.toFixed(2)), 100);
  assert.strictEqual(Number(sellGold.rewardUsd.toFixed(2)), 200);

  // Directional validation guards
  assert.ok(
    TWR.calculateRiskPositionByPrice({
      pair: 'EUR/USD',
      balance: 10000,
      riskPct: 1,
      entry: 1.085,
      slPrice: 1.09,
      tpPrice: 1.095,
      dir: 'buy'
    }).error
  );
  assert.ok(
    TWR.calculateRiskPositionByPrice({
      pair: 'EUR/USD',
      balance: 10000,
      riskPct: 1,
      entry: 1.085,
      slPrice: 1.09,
      tpPrice: 1.095,
      dir: 'sell'
    }).error
  );
});

test('Balance-ratio By Price mode computes pips, lots, risk, and validates Buy/Sell levels', () => {
  const buy = TWR.calculateBalancePositionByPrice({
    pair: 'EUR/USD',
    account: 1000,
    entry: 1.085,
    slPrice: 1.08,
    tpPrice: 1.095,
    dir: 'buy'
  });
  assert.strictEqual(buy.error, undefined);
  assert.strictEqual(buy.lots, 0.1);
  assert.strictEqual(Number(buy.slPips.toFixed(2)), 50);
  assert.strictEqual(Number(buy.tpPips.toFixed(2)), 100);
  assert.strictEqual(Number(buy.riskUsd.toFixed(2)), 50);
  assert.strictEqual(Number(buy.rewardUsd.toFixed(2)), 100);

  const sellGold = TWR.calculateBalancePositionByPrice({
    pair: 'XAU/USD',
    account: 5000,
    entry: 2650,
    slPrice: 2653,
    tpPrice: 2644,
    dir: 'sell'
  });
  assert.strictEqual(sellGold.error, undefined);
  assert.strictEqual(sellGold.lots, 0.5);
  assert.strictEqual(Number(sellGold.slPips.toFixed(2)), 30);
  assert.strictEqual(Number(sellGold.tpPips.toFixed(2)), 60);
  assert.strictEqual(Number(sellGold.riskUsd.toFixed(2)), 150);
  assert.strictEqual(Number(sellGold.rewardUsd.toFixed(2)), 300);

  assert.ok(
    TWR.calculateBalancePositionByPrice({
      pair: 'EUR/USD',
      account: 1000,
      entry: 1.085,
      slPrice: 1.09,
      tpPrice: 1.095,
      dir: 'buy'
    }).error
  );
});

test('Account currency switcher converts pip values, lots, and money formatting', () => {
  // Balance-Ratio in INR: ₹84,500 = $1,000 USD -> 0.10 lot, pipVal = 10 * 84.5 * 0.1 = ₹84.50/pip
  const inrBal = TWR.calculateBalancePosition({
    pair: 'EUR/USD',
    acctCcy: 'INR',
    account: 84500,
    entry: 1.085,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(inrBal.error, undefined);
  assert.strictEqual(inrBal.lots, 0.1);
  assert.strictEqual(Number(inrBal.riskUsd.toFixed(2)), 4225);
  assert.strictEqual(Number(inrBal.rewardUsd.toFixed(2)), 8450);
  assert.strictEqual(TWR.formatMoney(inrBal.riskUsd, 'INR'), '₹4,225.00');

  // Risk % in EUR: €10,000 at 1% (€100 risk), 50 pips, pipVal = €9.20/pip/std lot -> rawLots = 0.2173 -> floored 0.21
  const eurRisk = TWR.calculateRiskPosition({
    pair: 'EUR/USD',
    acctCcy: 'EUR',
    balance: 10000,
    riskPct: 1,
    entry: 1.085,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(eurRisk.lots, 0.21);
  assert.ok(eurRisk.riskUsd <= eurRisk.targetRiskUsd);
  assert.strictEqual(TWR.formatMoney(15250, 'JPY'), '¥15,250');
});

test('Break-Even (1:1) and split TP1 / TP2 levels are computed accurately', () => {
  const buy = TWR.calculateBalancePosition({
    pair: 'EUR/USD',
    acctCcy: 'USD',
    account: 1000,
    entry: 1.085,
    slPips: 50,
    tpPips: 150,
    dir: 'buy'
  });
  assert.strictEqual(buy.lots, 0.1);
  assert.strictEqual(Number(buy.levels.bePrice.toFixed(4)), 1.09);
  assert.strictEqual(buy.levels.canSplit, true);
  assert.strictEqual(buy.levels.tp1Lots, 0.05);
  assert.strictEqual(buy.levels.tp2Lots, 0.05);
  assert.strictEqual(buy.levels.tp1Pips, 75);
  assert.strictEqual(Number(buy.levels.tp1Price.toFixed(4)), 1.0925);
  assert.strictEqual(Number(buy.levels.tp2Price.toFixed(4)), 1.1);
  assert.strictEqual(Number(buy.levels.tp1Reward.toFixed(2)), 37.5);
  assert.strictEqual(Number(buy.levels.tp2Reward.toFixed(2)), 75);
  assert.strictEqual(Number(buy.levels.splitTotalReward.toFixed(2)), 112.5);

  const micro = TWR.calculateBalancePosition({
    pair: 'EUR/USD',
    acctCcy: 'USD',
    account: 100,
    entry: 1.085,
    slPips: 50,
    tpPips: 100,
    dir: 'buy'
  });
  assert.strictEqual(micro.lots, 0.01);
  assert.strictEqual(micro.levels.canSplit, false);
});

test('PWA manifest, service worker, offline CSS and standalone HTML files exist', () => {
  const manifestPath = path.join(rootDir, 'manifest.json');
  const swPath = path.join(rootDir, 'sw.js');
  const cssPath = path.join(rootDir, 'shared', 'app.css');
  assert.ok(fs.existsSync(manifestPath), 'Missing manifest.json');
  assert.ok(fs.existsSync(swPath), 'Missing sw.js');
  assert.ok(fs.existsSync(cssPath), 'Missing shared/app.css');

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.strictEqual(manifest.name, 'Forex Calculator: Lot Size');
  assert.strictEqual(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
});

test('HTML files have no broken ../forex-calculator links, use offline app.css, manifest and logo', () => {
  const logoPath = path.join(rootDir, 'assets', 'logo.jpg');
  assert.ok(fs.existsSync(logoPath), 'Missing assets/logo.jpg');
  const htmlFiles = [
    path.join(rootDir, 'trade_with_ronnn', 'code.html'),
    path.join(rootDir, 'calculation_results', 'code.html'),
    path.join(rootDir, 'trading_risk_calculator', 'code.html'),
    path.join(rootDir, 'auto_sl_tp_calculator', 'code.html')
  ];
  for (const file of htmlFiles) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(!content.includes('TradeWithRonnn.html'), `Broken legacy link in ${file}`);
    assert.ok(!content.includes('cdn.tailwindcss.com'), `External Tailwind CDN still present in ${file}`);
    assert.ok(content.includes('../shared/app.css'), `Missing offline CSS in ${file}`);
    assert.ok(content.includes('../manifest.json'), `Missing PWA manifest in ${file}`);
    assert.ok(content.includes('../shared/calculator-config.js'), `Missing shared script in ${file}`);
    assert.ok(content.includes('../assets/logo.jpg'), `Missing logo reference in ${file}`);
    assert.ok(!content.includes('min-h-[1024px]'), `Legacy min-h-[1024px] in ${file}`);
  }
});

test('HTML inline scripts parse cleanly and all getElementById targets exist', () => {
  const htmlFiles = [
    path.join(rootDir, 'trade_with_ronnn', 'code.html'),
    path.join(rootDir, 'calculation_results', 'code.html'),
    path.join(rootDir, 'trading_risk_calculator', 'code.html'),
    path.join(rootDir, 'auto_sl_tp_calculator', 'code.html')
  ];
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
    assert.ok(scripts.length >= 2, `Expected >= 2 inline scripts in ${file}`);
    for (let i = 0; i < scripts.length; i += 1) {
      new vm.Script(scripts[i][1], { filename: `${file}#script${i}` });
      const idRefs = [...scripts[i][1].matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)];
      for (const match of idRefs) {
        assert.ok(html.includes(`id="${match[1]}"`), `Missing DOM id="${match[1]}" in ${file}`);
      }
    }
  }
});

console.log(`\nAll ${passed} checks passed.`);
