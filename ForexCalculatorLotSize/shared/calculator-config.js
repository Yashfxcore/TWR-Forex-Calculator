(function (global) {
  'use strict';

  var INSTRUMENT_GROUPS = [
    {
      label: 'Major Currency Pairs',
      pairs: [
        'EUR/USD',
        'GBP/USD',
        'USD/JPY',
        'USD/CHF',
        'AUD/USD',
        'USD/CAD',
        'NZD/USD'
      ]
    },
    {
      label: 'Cross Currency Pairs',
      pairs: [
        'EUR/GBP',
        'EUR/JPY',
        'GBP/JPY',
        'EUR/AUD',
        'EUR/CAD',
        'GBP/CHF',
        'AUD/JPY',
        'NZD/JPY',
        'CAD/JPY',
        'CHF/JPY'
      ]
    },
    {
      label: 'Precious Metals',
      pairs: ['XAU/USD', 'XAG/USD', 'XPT/USD', 'XPD/USD']
    },
    {
      label: 'Cryptocurrencies',
      pairs: ['BTC/USD', 'ETH/USD', 'SOL/USD', 'XRP/USD', 'LTC/USD']
    }
  ];

  var INSTRUMENTS = {
    'EUR/USD': {
      name: 'Euro / US Dollar',
      category: 'forex',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '1.0850'
    },
    'GBP/USD': {
      name: 'British Pound / US Dollar',
      category: 'forex',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '1.2700'
    },
    'USD/JPY': {
      name: 'US Dollar / Japanese Yen',
      category: 'forex',
      quoteType: 'USD_BASE',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '152.50'
    },
    'USD/CHF': {
      name: 'US Dollar / Swiss Franc',
      category: 'forex',
      quoteType: 'USD_BASE',
      pipVal: 11.2,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '0.8800'
    },
    'AUD/USD': {
      name: 'Australian Dollar / US Dollar',
      category: 'forex',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '0.6550'
    },
    'USD/CAD': {
      name: 'US Dollar / Canadian Dollar',
      category: 'forex',
      quoteType: 'USD_BASE',
      pipVal: 7.2,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '1.3950'
    },
    'NZD/USD': {
      name: 'New Zealand Dollar / US Dollar',
      category: 'forex',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '0.5950'
    },
    'EUR/GBP': {
      name: 'Euro / British Pound',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 12.6,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '0.8540'
    },
    'EUR/JPY': {
      name: 'Euro / Japanese Yen',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '165.40'
    },
    'GBP/JPY': {
      name: 'British Pound / Japanese Yen',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '195.50'
    },
    'EUR/AUD': {
      name: 'Euro / Australian Dollar',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.5,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '1.6560'
    },
    'EUR/CAD': {
      name: 'Euro / Canadian Dollar',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 7.2,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '1.5130'
    },
    'GBP/CHF': {
      name: 'British Pound / Swiss Franc',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 11.2,
      pipSize: 0.0001,
      decimals: 4,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '1.1180'
    },
    'AUD/JPY': {
      name: 'Australian Dollar / Japanese Yen',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '99.80'
    },
    'NZD/JPY': {
      name: 'New Zealand Dollar / Japanese Yen',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '90.70'
    },
    'CAD/JPY': {
      name: 'Canadian Dollar / Japanese Yen',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '109.30'
    },
    'CHF/JPY': {
      name: 'Swiss Franc / Japanese Yen',
      category: 'forex',
      quoteType: 'CROSS',
      pipVal: 6.6,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 100000,
      unitLabel: 'units',
      sampleEntry: '173.20'
    },
    'XAU/USD': {
      name: 'Gold / US Dollar',
      category: 'metal',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.10,
      decimals: 2,
      contractSize: 100,
      unitLabel: 'oz',
      sampleEntry: '2650.00'
    },
    'XAG/USD': {
      name: 'Silver / US Dollar',
      category: 'metal',
      quoteType: 'USD',
      pipVal: 50.0,
      pipSize: 0.01,
      decimals: 2,
      contractSize: 5000,
      unitLabel: 'oz',
      sampleEntry: '31.20'
    },
    'XPT/USD': {
      name: 'Platinum / US Dollar',
      category: 'metal',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.10,
      decimals: 2,
      contractSize: 100,
      unitLabel: 'oz',
      sampleEntry: '965.00'
    },
    'XPD/USD': {
      name: 'Palladium / US Dollar',
      category: 'metal',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.10,
      decimals: 2,
      contractSize: 100,
      unitLabel: 'oz',
      sampleEntry: '1020.00'
    },
    'BTC/USD': {
      name: 'Bitcoin / US Dollar',
      category: 'crypto',
      quoteType: 'USD',
      pipVal: 1.0,
      pipSize: 1.00,
      decimals: 2,
      contractSize: 1,
      unitLabel: 'BTC',
      sampleEntry: '95000.00'
    },
    'ETH/USD': {
      name: 'Ethereum / US Dollar',
      category: 'crypto',
      quoteType: 'USD',
      pipVal: 1.0,
      pipSize: 1.00,
      decimals: 2,
      contractSize: 1,
      unitLabel: 'ETH',
      sampleEntry: '3600.00'
    },
    'SOL/USD': {
      name: 'Solana / US Dollar',
      category: 'crypto',
      quoteType: 'USD',
      pipVal: 1.0,
      pipSize: 0.10,
      decimals: 2,
      contractSize: 10,
      unitLabel: 'SOL',
      sampleEntry: '220.00'
    },
    'XRP/USD': {
      name: 'Ripple / US Dollar',
      category: 'crypto',
      quoteType: 'USD',
      pipVal: 10.0,
      pipSize: 0.001,
      decimals: 4,
      contractSize: 10000,
      unitLabel: 'XRP',
      sampleEntry: '2.4000'
    },
    'LTC/USD': {
      name: 'Litecoin / US Dollar',
      category: 'crypto',
      quoteType: 'USD',
      pipVal: 1.0,
      pipSize: 0.10,
      decimals: 2,
      contractSize: 10,
      unitLabel: 'LTC',
      sampleEntry: '115.00'
    }
  };

  var ACCOUNT_CURRENCIES = {
    USD: { code: 'USD', symbol: '$', name: 'US Dollar', rateFromUsd: 1.0, decimals: 2 },
    EUR: { code: 'EUR', symbol: '€', name: 'Euro', rateFromUsd: 0.92, decimals: 2 },
    GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rateFromUsd: 0.79, decimals: 2 },
    INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', rateFromUsd: 84.5, decimals: 2 },
    JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rateFromUsd: 152.5, decimals: 0 },
    AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rateFromUsd: 1.53, decimals: 2 },
    CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rateFromUsd: 1.395, decimals: 2 },
    CHF: { code: 'CHF', symbol: 'CHF ', name: 'Swiss Franc', rateFromUsd: 0.88, decimals: 2 }
  };

  var CURRENCY_STORAGE_KEY = 'twr-account-currency';
  var HISTORY_STORAGE_KEY = 'twr-trade-history';
  var MAX_HISTORY_ITEMS = 8;

  function getInstrument(pair) {
    return INSTRUMENTS[pair] || INSTRUMENTS['EUR/USD'];
  }

  function getCurrencyMeta(code) {
    var key = code && ACCOUNT_CURRENCIES[code] ? code : 'USD';
    return ACCOUNT_CURRENCIES[key];
  }

  function getSavedCurrency() {
    try {
      var saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved && ACCOUNT_CURRENCIES[saved]) return saved;
    } catch (e) {}
    return 'USD';
  }

  function saveCurrency(code) {
    var valid = getCurrencyMeta(code).code;
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, valid);
    } catch (e) {}
    return valid;
  }

  /**
   * Compute USD pip value per 1.00 standard lot.
   * For USD-base pairs (USD/JPY, USD/CHF, USD/CAD), uses live entry price.
   */
  function getPipValuePerLot(pair, entryPrice) {
    var meta = getInstrument(pair);
    if (meta.quoteType === 'USD_BASE' && isFinite(entryPrice) && entryPrice > 0) {
      return (meta.contractSize * meta.pipSize) / entryPrice;
    }
    return meta.pipVal;
  }

  /**
   * Convert USD pip value per 1.00 standard lot into the chosen account currency.
   */
  function getPipValuePerLotInCurrency(pair, entryPrice, acctCcy) {
    var usdPipVal = getPipValuePerLot(pair, entryPrice);
    var ccy = getCurrencyMeta(acctCcy);
    return usdPipVal * ccy.rateFromUsd;
  }

  function populatePairSelect(selectEl, selectedPair) {
    if (!selectEl) return;
    var target = selectedPair && INSTRUMENTS[selectedPair] ? selectedPair : 'EUR/USD';
    selectEl.innerHTML = '';
    for (var i = 0; i < INSTRUMENT_GROUPS.length; i++) {
      var group = INSTRUMENT_GROUPS[i];
      var optgroup = document.createElement('optgroup');
      optgroup.label = group.label;
      for (var j = 0; j < group.pairs.length; j++) {
        var code = group.pairs[j];
        var meta = INSTRUMENTS[code];
        var opt = document.createElement('option');
        opt.value = code;
        opt.textContent = code + ' — ' + meta.name;
        if (code === target) opt.selected = true;
        optgroup.appendChild(opt);
      }
      selectEl.appendChild(optgroup);
    }
  }

  function populateCurrencySelect(selectEl, selectedCode) {
    if (!selectEl) return;
    var target = getCurrencyMeta(selectedCode).code;
    selectEl.innerHTML = '';
    var codes = Object.keys(ACCOUNT_CURRENCIES);
    for (var i = 0; i < codes.length; i++) {
      var c = ACCOUNT_CURRENCIES[codes[i]];
      var opt = document.createElement('option');
      opt.value = c.code;
      opt.textContent = c.code + ' (' + c.symbol.trim() + ')';
      if (c.code === target) opt.selected = true;
      selectEl.appendChild(opt);
    }
  }

  function formatMoney(amount, acctCcy) {
    var ccy = getCurrencyMeta(acctCcy);
    if (!isFinite(amount)) {
      return ccy.symbol + (ccy.decimals === 0 ? '0' : '0.00');
    }
    var sign = amount < 0 ? '-' : '';
    var abs = Math.abs(amount);
    return (
      sign +
      ccy.symbol +
      abs.toLocaleString('en-US', {
        minimumFractionDigits: ccy.decimals,
        maximumFractionDigits: ccy.decimals
      })
    );
  }

  function formatLots(lots) {
    if (!isFinite(lots) || lots <= 0) return '0.00';
    return lots.toFixed(2);
  }

  function formatUnits(lots, meta) {
    var raw = lots * meta.contractSize;
    if (!isFinite(raw) || raw <= 0) return '0 ' + meta.unitLabel;
    if (meta.contractSize >= 100) {
      return Math.round(raw).toLocaleString('en-US') + ' ' + meta.unitLabel;
    }
    var rounded = Math.round(raw * 100) / 100;
    return (
      rounded.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      }) +
      ' ' +
      meta.unitLabel
    );
  }

  function formatContractPerLot(contractSize, unitLabel) {
    if (!isFinite(contractSize) || contractSize <= 0) return '0 ' + unitLabel;
    if (contractSize >= 1) {
      return (
        contractSize.toLocaleString('en-US', {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2
        }) +
        ' ' +
        unitLabel +
        ' per 1.0'
      );
    }
    return contractSize.toString() + ' ' + unitLabel + ' per 1.0';
  }

  function formatPips(pips) {
    if (!isFinite(pips) || pips <= 0) return '0';
    var rounded = Math.round(pips * 100) / 100;
    return Number(rounded.toFixed(2)).toString();
  }

  function formatRR(tpPips, slPips) {
    if (!isFinite(tpPips) || !isFinite(slPips) || slPips <= 0 || tpPips <= 0) {
      return '0.0';
    }
    var rr = tpPips / slPips;
    return rr < 0.1 ? rr.toFixed(2) : rr.toFixed(1);
  }

  /**
   * Compute Break-Even (1:1) and split TP1 (50% target) / TP2 (100% target) levels.
   */
  function attachTradeLevels(res) {
    var sign = res.dir === 'sell' ? -1 : 1;
    var bePrice = res.entry + sign * res.slPips * res.meta.pipSize;
    var tp1Pips = res.tpPips * 0.5;
    var tp1Price = res.entry + sign * tp1Pips * res.meta.pipSize;
    var tp2Pips = res.tpPips;
    var tp2Price = res.tpPrice;

    var canSplit = res.lots >= 0.02;
    var tp1Lots = canSplit
      ? Math.floor((res.lots / 2) * 100 + 1e-9) / 100
      : res.lots;
    var tp2Lots = canSplit ? Number((res.lots - tp1Lots).toFixed(2)) : 0;

    var tp1Reward = canSplit
      ? tp1Lots * tp1Pips * res.pipValPerStd
      : res.lots * tp1Pips * res.pipValPerStd;
    var tp2Reward = canSplit ? tp2Lots * tp2Pips * res.pipValPerStd : 0;
    var splitTotalReward = canSplit ? tp1Reward + tp2Reward : res.rewardUsd;

    res.levels = {
      bePips: res.slPips,
      bePrice: bePrice,
      tp1Pips: tp1Pips,
      tp1Price: tp1Price,
      tp1Lots: tp1Lots,
      tp1Reward: tp1Reward,
      tp2Pips: tp2Pips,
      tp2Price: tp2Price,
      tp2Lots: tp2Lots,
      tp2Reward: tp2Reward,
      canSplit: canSplit,
      splitTotalReward: splitTotalReward
    };
    return res;
  }

  /**
   * Balance-ratio position sizing (~0.01 lot per $100 USD-equivalent balance).
   */
  function calculateBalancePosition(params) {
    var pair = params.pair && INSTRUMENTS[params.pair] ? params.pair : 'EUR/USD';
    var meta = getInstrument(pair);
    var ccy = getCurrencyMeta(params.acctCcy);
    var account = Number(params.account);
    var entry = Number(params.entry);
    var slPips = Number(params.slPips);
    var tpPips = Number(params.tpPips);
    var dir = params.dir === 'sell' ? 'sell' : 'buy';

    if (!isFinite(account) || account <= 0) {
      return { error: 'Please enter an Account Size greater than 0.' };
    }
    if (!isFinite(entry) || entry <= 0) {
      return { error: 'Please enter a valid Chart Entry Price greater than 0.' };
    }
    if (!isFinite(slPips) || slPips <= 0) {
      return { error: 'Stop Loss must be greater than 0 pips.' };
    }
    if (!isFinite(tpPips) || tpPips <= 0) {
      return { error: 'Take Profit must be greater than 0 pips.' };
    }

    var sign = dir === 'sell' ? -1 : 1;
    var slPrice = entry - sign * slPips * meta.pipSize;
    var tpPrice = entry + sign * tpPips * meta.pipSize;

    if (slPrice <= 0 || tpPrice <= 0) {
      return {
        error:
          'Your Stop Loss or Take Profit distance places the target price at or below zero. Please reduce the pip distance.'
      };
    }

    var accountUsd = account / ccy.rateFromUsd;
    var rawLots = accountUsd / 10000;
    var lots = Math.max(0.01, Math.round(rawLots * 100) / 100);
    var minLotClamped = rawLots < 0.01;
    var pipValPerStdUsd = getPipValuePerLot(pair, entry);
    var pipValPerStd = pipValPerStdUsd * ccy.rateFromUsd;
    var pipVal = lots * pipValPerStd;
    var riskUsd = slPips * pipVal;
    var rewardUsd = tpPips * pipVal;
    var riskPct = (riskUsd / account) * 100;

    return attachTradeLevels({
      mode: 'balance',
      pair: pair,
      meta: meta,
      acctCcy: ccy.code,
      ccyMeta: ccy,
      dir: dir,
      account: account,
      accountUsd: accountUsd,
      entry: entry,
      slPips: slPips,
      tpPips: tpPips,
      rawLots: rawLots,
      lots: lots,
      minLotClamped: minLotClamped,
      pipValPerStdUsd: pipValPerStdUsd,
      pipValPerStd: pipValPerStd,
      pipVal: pipVal,
      riskUsd: riskUsd,
      rewardUsd: rewardUsd,
      riskPct: riskPct,
      slPrice: slPrice,
      tpPrice: tpPrice
    });
  }

  function calculateBalancePositionByPrice(params) {
    var pair = params.pair && INSTRUMENTS[params.pair] ? params.pair : 'EUR/USD';
    var meta = getInstrument(pair);
    var ccy = getCurrencyMeta(params.acctCcy);
    var account = Number(params.account);
    var entry = Number(params.entry);
    var slPrice = Number(params.slPrice);
    var tpPrice = Number(params.tpPrice);
    var dir = params.dir === 'sell' ? 'sell' : 'buy';

    if (!isFinite(account) || account <= 0) {
      return { error: 'Please enter an Account Size greater than 0.' };
    }
    if (!isFinite(entry) || entry <= 0) {
      return { error: 'Please enter a valid Chart Entry Price greater than 0.' };
    }
    if (!isFinite(slPrice) || slPrice <= 0) {
      return { error: 'Please enter a valid Stop Loss Price greater than 0.' };
    }
    if (!isFinite(tpPrice) || tpPrice <= 0) {
      return { error: 'Please enter a valid Take Profit Price greater than 0.' };
    }

    if (dir === 'buy') {
      if (slPrice >= entry) {
        return { error: 'For a Buy trade, Stop Loss Price must be below Chart Entry Price.' };
      }
      if (tpPrice <= entry) {
        return { error: 'For a Buy trade, Take Profit Price must be above Chart Entry Price.' };
      }
    } else {
      if (slPrice <= entry) {
        return { error: 'For a Sell trade, Stop Loss Price must be above Chart Entry Price.' };
      }
      if (tpPrice >= entry) {
        return { error: 'For a Sell trade, Take Profit Price must be below Chart Entry Price.' };
      }
    }

    var slPips = Math.abs(entry - slPrice) / meta.pipSize;
    var tpPips = Math.abs(tpPrice - entry) / meta.pipSize;

    var res = calculateBalancePosition({
      pair: pair,
      acctCcy: ccy.code,
      account: account,
      entry: entry,
      slPips: slPips,
      tpPips: tpPips,
      dir: dir
    });
    if (res.error) return res;

    res.slPrice = slPrice;
    res.tpPrice = tpPrice;
    res.levels.tp2Price = tpPrice;
    res.targetMode = 'price';
    return res;
  }

  /**
   * Risk-percentage position sizing in the selected account currency.
   */
  function calculateRiskPosition(params) {
    var pair = params.pair && INSTRUMENTS[params.pair] ? params.pair : 'EUR/USD';
    var meta = getInstrument(pair);
    var ccy = getCurrencyMeta(params.acctCcy);
    var balance = Number(params.balance);
    var riskPct = Number(params.riskPct);
    var entry = Number(params.entry);
    var slPips = Number(params.slPips);
    var tpPips = Number(params.tpPips);
    var dir = params.dir === 'sell' ? 'sell' : 'buy';

    if (!isFinite(balance) || balance <= 0) {
      return { error: 'Please enter an Account Balance greater than 0.' };
    }
    if (!isFinite(riskPct) || riskPct < 0.1 || riskPct > 100) {
      return { error: 'Risk Percentage must be between 0.1% and 100%.' };
    }
    if (!isFinite(entry) || entry <= 0) {
      return { error: 'Please enter a valid Entry Price greater than 0.' };
    }
    if (!isFinite(slPips) || slPips <= 0) {
      return { error: 'Stop Loss Distance must be greater than 0 pips.' };
    }
    if (!isFinite(tpPips) || tpPips <= 0) {
      return { error: 'Take Profit Distance must be greater than 0 pips.' };
    }

    var sign = dir === 'sell' ? -1 : 1;
    var slPrice = entry - sign * slPips * meta.pipSize;
    var tpPrice = entry + sign * tpPips * meta.pipSize;

    if (slPrice <= 0 || tpPrice <= 0) {
      return {
        error:
          'Your Stop Loss or Take Profit distance places the target price at or below zero. Please reduce the pip distance.'
      };
    }

    var targetRiskUsd = balance * (riskPct / 100);
    var pipValPerStdUsd = getPipValuePerLot(pair, entry);
    var pipValPerStd = pipValPerStdUsd * ccy.rateFromUsd;
    var rawLots = targetRiskUsd / (slPips * pipValPerStd);
    var minLotClamped = rawLots < 0.01;
    var lots = minLotClamped
      ? 0.01
      : Math.floor(rawLots * 100 + 1e-9) / 100;
    var pipVal = lots * pipValPerStd;
    var actualRiskUsd = slPips * pipVal;
    var actualRiskPct = (actualRiskUsd / balance) * 100;
    var rewardUsd = tpPips * pipVal;

    return attachTradeLevels({
      mode: 'risk',
      pair: pair,
      meta: meta,
      acctCcy: ccy.code,
      ccyMeta: ccy,
      dir: dir,
      account: balance,
      targetRiskPct: riskPct,
      targetRiskUsd: targetRiskUsd,
      entry: entry,
      slPips: slPips,
      tpPips: tpPips,
      rawLots: rawLots,
      lots: lots,
      minLotClamped: minLotClamped,
      pipValPerStdUsd: pipValPerStdUsd,
      pipValPerStd: pipValPerStd,
      pipVal: pipVal,
      riskUsd: actualRiskUsd,
      riskPct: actualRiskPct,
      rewardUsd: rewardUsd,
      slPrice: slPrice,
      tpPrice: tpPrice
    });
  }

  function calculateRiskPositionByPrice(params) {
    var pair = params.pair && INSTRUMENTS[params.pair] ? params.pair : 'EUR/USD';
    var meta = getInstrument(pair);
    var ccy = getCurrencyMeta(params.acctCcy);
    var balance = Number(params.balance);
    var riskPct = Number(params.riskPct);
    var entry = Number(params.entry);
    var slPrice = Number(params.slPrice);
    var tpPrice = Number(params.tpPrice);
    var dir = params.dir === 'sell' ? 'sell' : 'buy';

    if (!isFinite(balance) || balance <= 0) {
      return { error: 'Please enter an Account Balance greater than 0.' };
    }
    if (!isFinite(riskPct) || riskPct < 0.1 || riskPct > 100) {
      return { error: 'Risk Percentage must be between 0.1% and 100%.' };
    }
    if (!isFinite(entry) || entry <= 0) {
      return { error: 'Please enter a valid Entry Price greater than 0.' };
    }
    if (!isFinite(slPrice) || slPrice <= 0) {
      return { error: 'Please enter a valid Stop Loss Price greater than 0.' };
    }
    if (!isFinite(tpPrice) || tpPrice <= 0) {
      return { error: 'Please enter a valid Take Profit Price greater than 0.' };
    }

    if (dir === 'buy') {
      if (slPrice >= entry) {
        return { error: 'For a Buy (Long) trade, Stop Loss Price must be below Entry Price.' };
      }
      if (tpPrice <= entry) {
        return { error: 'For a Buy (Long) trade, Take Profit Price must be above Entry Price.' };
      }
    } else {
      if (slPrice <= entry) {
        return { error: 'For a Sell (Short) trade, Stop Loss Price must be above Entry Price.' };
      }
      if (tpPrice >= entry) {
        return { error: 'For a Sell (Short) trade, Take Profit Price must be below Entry Price.' };
      }
    }

    var slPips = Math.abs(entry - slPrice) / meta.pipSize;
    var tpPips = Math.abs(tpPrice - entry) / meta.pipSize;

    var res = calculateRiskPosition({
      pair: pair,
      acctCcy: ccy.code,
      balance: balance,
      riskPct: riskPct,
      entry: entry,
      slPips: slPips,
      tpPips: tpPips,
      dir: dir
    });
    if (res.error) return res;

    res.slPrice = slPrice;
    res.tpPrice = tpPrice;
    res.levels.tp2Price = tpPrice;
    res.targetMode = 'price';
    return res;
  }

  function calculateAutoTargets(params) {
    var pair = params.pair && INSTRUMENTS[params.pair] ? params.pair : 'EUR/USD';
    var meta = getInstrument(pair);
    var ccy = getCurrencyMeta(params.acctCcy);
    var balance = Number(params.balance);
    var entry = Number(params.entry);
    var riskPct = params.riskPct !== undefined ? Number(params.riskPct) : 2;
    var rrRatio = params.rrRatio !== undefined ? Number(params.rrRatio) : 2;
    var dir = params.dir === 'sell' ? 'sell' : 'buy';

    if (!isFinite(balance) || balance <= 0) {
      return { error: 'Please enter an Account Balance greater than 0.' };
    }
    if (!isFinite(entry) || entry <= 0) {
      return { error: 'Please enter a valid Entry Price greater than 0.' };
    }
    if (!isFinite(riskPct) || riskPct < 0.1 || riskPct > 100) {
      return { error: 'Risk Percentage must be between 0.1% and 100%.' };
    }
    if (!isFinite(rrRatio) || rrRatio <= 0 || rrRatio > 50) {
      return { error: 'Risk-to-Reward ratio must be greater than 0 and up to 50.' };
    }

    var balanceUsd = balance / ccy.rateFromUsd;
    var rawLots = balanceUsd / 10000;
    var minLotClamped = rawLots < 0.01;
    var lots = Math.max(0.01, Math.round(rawLots * 100) / 100);
    var pipValPerStdUsd = getPipValuePerLot(pair, entry);
    var pipValPerStd = pipValPerStdUsd * ccy.rateFromUsd;
    var pipVal = lots * pipValPerStd;

    var riskUsd = balance * (riskPct / 100);
    var rewardUsd = riskUsd * rrRatio;
    var slPips = riskUsd / pipVal;
    var tpPips = slPips * rrRatio;

    var sign = dir === 'sell' ? -1 : 1;
    var slPrice = entry - sign * slPips * meta.pipSize;
    var tpPrice = entry + sign * tpPips * meta.pipSize;

    if (slPrice <= 0 || tpPrice <= 0) {
      return {
        error:
          'This Risk % or R:R places Stop Loss or Take Profit at or below zero. Lower your Risk % or R:R ratio.'
      };
    }

    return attachTradeLevels({
      mode: 'auto',
      pair: pair,
      meta: meta,
      acctCcy: ccy.code,
      ccyMeta: ccy,
      dir: dir,
      account: balance,
      targetRiskPct: riskPct,
      rrRatio: rrRatio,
      entry: entry,
      slPips: slPips,
      tpPips: tpPips,
      rawLots: rawLots,
      lots: lots,
      minLotClamped: minLotClamped,
      pipValPerStdUsd: pipValPerStdUsd,
      pipValPerStd: pipValPerStd,
      pipVal: pipVal,
      riskUsd: riskUsd,
      riskPct: riskPct,
      rewardUsd: rewardUsd,
      slPrice: slPrice,
      tpPrice: tpPrice
    });
  }

  /**
   * Render visual SL <-> Entry <-> BE <-> TP1 <-> TP2 price ruler.
   */
  function renderPriceBar(containerEl, res) {
    if (!containerEl) return;
    if (!res || res.error) {
      containerEl.innerHTML =
        '<p class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Enter valid inputs to preview the SL ↔ Entry ↔ TP price bar.</p>';
      return;
    }

    var totalPips = res.slPips + res.tpPips;
    var entryPct = totalPips > 0 ? (res.slPips / totalPips) * 100 : 33.3;
    entryPct = Math.max(12, Math.min(82, entryPct));
    var lossWidth = entryPct;
    var gainWidth = 100 - entryPct;

    var beOffsetPct = totalPips > 0 ? ((res.slPips + res.levels.bePips) / totalPips) * 100 : entryPct + gainWidth * 0.5;
    var showBe = res.levels.bePips < res.tpPips * 0.92;
    var tp1Pct = entryPct + gainWidth * 0.5;

    var dec = res.meta.decimals;
    var slStr = res.slPrice.toFixed(dec);
    var entryStr = res.entry.toFixed(dec);
    var beStr = res.levels.bePrice.toFixed(dec);
    var tp1Str = res.levels.tp1Price.toFixed(dec);
    var tp2Str = res.tpPrice.toFixed(dec);

    var beMarkerHtml = showBe
      ? '<span class="price-bar-tick price-bar-tick-be" style="left:' +
        Math.min(92, beOffsetPct).toFixed(1) +
        '%" title="1:1 Break-Even: ' +
        beStr +
        '"></span>'
      : '';

    containerEl.innerHTML =
      '<div class="price-bar-wrap">' +
      '  <div class="price-bar-head">' +
      '    <span class="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">SL ↔ Entry ↔ TP Ruler</span>' +
      '    <span class="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">' +
      res.dir.toUpperCase() +
      ' · 1 : ' +
      formatRR(res.tpPips, res.slPips) +
      ' R:R</span>' +
      '  </div>' +
      '  <div class="price-bar-track" role="img" aria-label="Trade price levels from Stop Loss to Take Profit">' +
      '    <div class="price-bar-loss" style="width:' +
      lossWidth.toFixed(1) +
      '%"></div>' +
      '    <div class="price-bar-gain" style="width:' +
      gainWidth.toFixed(1) +
      '%"></div>' +
      '    <span class="price-bar-dot price-bar-dot-sl" style="left:0%"></span>' +
      '    <span class="price-bar-dot price-bar-dot-entry" style="left:' +
      entryPct.toFixed(1) +
      '%"></span>' +
      beMarkerHtml +
      '    <span class="price-bar-tick price-bar-tick-tp1" style="left:' +
      tp1Pct.toFixed(1) +
      '%" title="TP1 (50%): ' +
      tp1Str +
      '"></span>' +
      '    <span class="price-bar-dot price-bar-dot-tp" style="left:100%"></span>' +
      '  </div>' +
      '  <div class="price-bar-labels">' +
      '    <div class="price-bar-lbl text-left">' +
      '      <span class="text-light-error dark:text-dark-error font-semibold">SL</span>' +
      '      <span class="font-mono">' +
      slStr +
      '</span>' +
      '    </div>' +
      '    <div class="price-bar-lbl text-center">' +
      '      <span class="text-light-primary dark:text-dark-primary font-semibold">Entry</span>' +
      '      <span class="font-mono">' +
      entryStr +
      '</span>' +
      '    </div>' +
      '    <div class="price-bar-lbl text-center">' +
      '      <span class="text-light-tertiary dark:text-dark-tertiary font-semibold">BE (1:1)</span>' +
      '      <span class="font-mono">' +
      beStr +
      '</span>' +
      '    </div>' +
      '    <div class="price-bar-lbl text-center">' +
      '      <span class="text-light-secondary dark:text-dark-secondary font-semibold">TP1 (50%)</span>' +
      '      <span class="font-mono">' +
      tp1Str +
      '</span>' +
      '    </div>' +
      '    <div class="price-bar-lbl text-right">' +
      '      <span class="text-light-secondary dark:text-dark-secondary font-semibold">TP2 (Full)</span>' +
      '      <span class="font-mono">' +
      tp2Str +
      '</span>' +
      '    </div>' +
      '  </div>' +
      '</div>';
  }

  /**
   * Render Break-Even (1:1) and TP1 / TP2 split targets summary.
   */
  function renderTargetsPanel(containerEl, res) {
    if (!containerEl) return;
    if (!res || res.error) {
      containerEl.innerHTML =
        '<p class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Valid calculation required for Break-Even and TP1/TP2 targets.</p>';
      return;
    }
    var dec = res.meta.decimals;
    var lv = res.levels;
    var ccy = res.acctCcy;
    var tp1Sub = lv.canSplit
      ? 'Close ' + formatLots(lv.tp1Lots) + ' lot (+' + formatMoney(lv.tp1Reward, ccy) + ')'
      : '50% mark (+' + formatPips(lv.tp1Pips) + ' pips)';
    var tp2Sub = lv.canSplit
      ? 'Close ' + formatLots(lv.tp2Lots) + ' lot (+' + formatMoney(lv.tp2Reward, ccy) + ') · Blended +' + formatMoney(lv.splitTotalReward, ccy)
      : 'Full close ' + formatLots(res.lots) + ' lot (+' + formatMoney(res.rewardUsd, ccy) + ')';

    containerEl.innerHTML =
      '<div class="targets-grid">' +
      '  <div class="target-tile">' +
      '    <span class="font-label text-label-sm text-light-tertiary dark:text-dark-tertiary">Break-Even (1:1)</span>' +
      '    <span class="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">' +
      lv.bePrice.toFixed(dec) +
      '</span>' +
      '    <span class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Move SL to entry at +' +
      formatPips(lv.bePips) +
      ' pips</span>' +
      '  </div>' +
      '  <div class="target-tile">' +
      '    <span class="font-label text-label-sm text-light-secondary dark:text-dark-secondary">TP1 (50% Partial)</span>' +
      '    <span class="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">' +
      lv.tp1Price.toFixed(dec) +
      '</span>' +
      '    <span class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">' +
      tp1Sub +
      '</span>' +
      '  </div>' +
      '  <div class="target-tile">' +
      '    <span class="font-label text-label-sm text-light-secondary dark:text-dark-secondary">TP2 (Final Target)</span>' +
      '    <span class="font-mono text-mono-sm text-light-secondary dark:text-dark-secondary tabular-nums">' +
      lv.tp2Price.toFixed(dec) +
      '</span>' +
      '    <span class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">' +
      tp2Sub +
      '</span>' +
      '  </div>' +
      '</div>';
  }

  /**
   * Trade History / Recent Calculations stored in localStorage.
   */
  function getTradeHistory() {
    try {
      var raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeTradeHistory(items) {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items.slice(0, MAX_HISTORY_ITEMS)));
    } catch (e) {}
  }

  function saveTradeToHistory(res) {
    if (!res || res.error) return getTradeHistory();
    var items = getTradeHistory();
    var entryItem = {
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      ts: Date.now(),
      mode: res.mode,
      targetMode: res.targetMode || 'pips',
      pair: res.pair,
      acctCcy: res.acctCcy,
      account: res.account,
      riskPct: res.targetRiskPct !== undefined ? res.targetRiskPct : res.riskPct,
      rrRatio: res.rrRatio !== undefined ? res.rrRatio : Number((res.tpPips / res.slPips).toFixed(2)),
      entry: res.entry,
      slPips: Number(res.slPips.toFixed(2)),
      tpPips: Number(res.tpPips.toFixed(2)),
      slPrice: Number(res.slPrice.toFixed(res.meta.decimals)),
      tpPrice: Number(res.tpPrice.toFixed(res.meta.decimals)),
      dir: res.dir,
      lots: res.lots,
      riskAmt: res.riskUsd,
      rewardAmt: res.rewardUsd
    };

    if (items.length > 0) {
      var top = items[0];
      if (
        top.mode === entryItem.mode &&
        top.pair === entryItem.pair &&
        top.acctCcy === entryItem.acctCcy &&
        top.account === entryItem.account &&
        top.entry === entryItem.entry &&
        top.slPrice === entryItem.slPrice &&
        top.tpPrice === entryItem.tpPrice &&
        top.dir === entryItem.dir
      ) {
        return items;
      }
    }

    items.unshift(entryItem);
    var trimmed = items.slice(0, MAX_HISTORY_ITEMS);
    writeTradeHistory(trimmed);
    return trimmed;
  }

  function deleteTradeHistoryItem(id) {
    var filtered = getTradeHistory().filter(function (item) {
      return item.id !== id;
    });
    writeTradeHistory(filtered);
    return filtered;
  }

  function clearTradeHistory() {
    writeTradeHistory([]);
    return [];
  }

  function renderTradeHistory(containerEl, onSelect) {
    if (!containerEl) return;
    var items = getTradeHistory();
    if (items.length === 0) {
      containerEl.innerHTML =
        '<p class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">No saved trades yet. Click <strong>Save Trade</strong> to log setups for quick reload.</p>';
      return;
    }

    var html = '<div class="history-list">';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var modeLabel =
        it.mode === 'risk' ? 'Risk %' : it.mode === 'auto' ? 'Auto SL/TP' : 'Balance';
      html +=
        '<div class="history-row">' +
        '  <button type="button" class="history-load-btn" data-history-id="' +
        it.id +
        '">' +
        '    <span class="font-mono text-label-md text-light-on-surface dark:text-dark-on-surface">' +
        it.pair +
        ' · ' +
        it.dir.toUpperCase() +
        ' · ' +
        formatLots(it.lots) +
        ' lot</span>' +
        '    <span class="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">' +
        modeLabel +
        ' · ' +
        formatMoney(it.account, it.acctCcy) +
        ' · Entry ' +
        it.entry +
        ' · SL ' +
        it.slPrice +
        ' · TP ' +
        it.tpPrice +
        '</span>' +
        '  </button>' +
        '  <button type="button" class="history-del-btn" data-delete-id="' +
        it.id +
        '" aria-label="Delete saved trade">×</button>' +
        '</div>';
    }
    html += '</div>';
    containerEl.innerHTML = html;

    var loadBtns = containerEl.querySelectorAll('.history-load-btn');
    for (var j = 0; j < loadBtns.length; j++) {
      loadBtns[j].addEventListener('click', function () {
        var id = this.getAttribute('data-history-id');
        var list = getTradeHistory();
        for (var k = 0; k < list.length; k++) {
          if (list[k].id === id && typeof onSelect === 'function') {
            onSelect(list[k]);
            break;
          }
        }
      });
    }

    var delBtns = containerEl.querySelectorAll('.history-del-btn');
    for (var m = 0; m < delBtns.length; m++) {
      delBtns[m].addEventListener('click', function () {
        var id = this.getAttribute('data-delete-id');
        deleteTradeHistoryItem(id);
        renderTradeHistory(containerEl, onSelect);
      });
    }
  }

  /**
   * Offline-safe crisp SVG icons replacing Material Symbols font ligatures.
   */
  var ICON_PATHS = {
    calculate: '<rect x="5" y="3" width="14" height="18" rx="2"/><line x1="8" y1="7" x2="16" y2="7"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="12" y1="11" x2="16" y2="11"/><line x1="8" y1="15" x2="10" y2="15"/><line x1="12" y1="15" x2="16" y2="15"/><line x1="8" y1="18" x2="10" y2="18"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"/>',
    auto_fix_high: '<path d="M4 20L15 9l2 2L6 22z"/><path d="M15 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><path d="M19 12l.7 1.3 1.3.7-1.3.7L19 16l-.7-1.3L17 14l1.3-.7z"/>',
    smartphone: '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>',
    dark_mode: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>',
    light_mode: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    balance: '<line x1="12" y1="4" x2="12" y2="20"/><line x1="5" y1="8" x2="19" y2="8"/><path d="M5 8l-2 5h4l-2-5zM19 8l-2 5h4l-2-5z"/><line x1="8" y1="20" x2="16" y2="20"/>',
    trending_up: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
    restart_alt: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/>',
    analytics: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="8" y1="16" x2="8" y2="12"/><line x1="12" y1="16" x2="12" y2="8"/><line x1="16" y1="16" x2="16" y2="10"/>',
    arrow_back: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    error: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    warning: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    info: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    bookmark_add: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h7"/><line x1="17" y1="3" x2="17" y2="9"/><line x1="14" y1="6" x2="20" y2="6"/>',
    history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/><polyline points="12 7 12 12 15 14"/>',
    delete_sweep: '<polyline points="3 6 5 6 21 6"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/>'
  };

  function setIconSvg(el, name) {
    if (!el || !ICON_PATHS[name]) return;
    el.innerHTML =
      '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICON_PATHS[name] +
      '</svg>';
  }

  function hydrateIcons() {
    var nodes = document.querySelectorAll('.material-symbols-outlined');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var name = (el.getAttribute('data-icon') || el.textContent || '').trim();
      if (ICON_PATHS[name]) {
        el.setAttribute('data-icon', name);
        setIconSvg(el, name);
      }
    }
  }

  function buildQueryString(params) {
    var search = new URLSearchParams();
    var keys = Object.keys(params);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
        search.set(k, String(params[k]));
      }
    }
    return search.toString();
  }

  function initThemeToggle(toggleId, iconId, labelId) {
    hydrateIcons();
    var themeToggle = document.getElementById(toggleId || 'theme-toggle');
    var themeIcon = document.getElementById(iconId || 'theme-icon');
    var themeLabel = document.getElementById(labelId || 'theme-label');
    if (themeToggle && themeIcon && themeLabel) {
      function sync() {
        var isDark = document.documentElement.classList.contains('dark');
        setIconSvg(themeIcon, isDark ? 'light_mode' : 'dark_mode');
        themeLabel.textContent = isDark ? 'Light' : 'Dark';
      }

      themeToggle.addEventListener('click', function () {
        var isDark = document.documentElement.classList.toggle('dark');
        try {
          localStorage.setItem('twr-theme', isDark ? 'dark' : 'light');
        } catch (e) {}
        sync();
      });

      sync();
    }

    try {
      if (global.self !== global.top) {
        var mobileLinks = document.querySelectorAll('[data-mobile-view-link]');
        for (var j = 0; j < mobileLinks.length; j++) {
          mobileLinks[j].classList.add('hidden');
        }
      }
    } catch (e) {}
  }

  function registerServiceWorker(swPath) {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && global.location && global.location.protocol !== 'file:') {
      try {
        navigator.serviceWorker.register(swPath || '../sw.js').catch(function () {});
      } catch (e) {}
    }
  }

  var api = {
    INSTRUMENT_GROUPS: INSTRUMENT_GROUPS,
    INSTRUMENTS: INSTRUMENTS,
    ACCOUNT_CURRENCIES: ACCOUNT_CURRENCIES,
    getInstrument: getInstrument,
    getCurrencyMeta: getCurrencyMeta,
    getSavedCurrency: getSavedCurrency,
    saveCurrency: saveCurrency,
    getPipValuePerLot: getPipValuePerLot,
    getPipValuePerLotInCurrency: getPipValuePerLotInCurrency,
    populatePairSelect: populatePairSelect,
    populateCurrencySelect: populateCurrencySelect,
    formatMoney: formatMoney,
    formatLots: formatLots,
    formatUnits: formatUnits,
    formatContractPerLot: formatContractPerLot,
    formatPips: formatPips,
    formatRR: formatRR,
    calculateBalancePosition: calculateBalancePosition,
    calculateBalancePositionByPrice: calculateBalancePositionByPrice,
    calculateRiskPosition: calculateRiskPosition,
    calculateRiskPositionByPrice: calculateRiskPositionByPrice,
    calculateAutoTargets: calculateAutoTargets,
    renderPriceBar: renderPriceBar,
    renderTargetsPanel: renderTargetsPanel,
    getTradeHistory: getTradeHistory,
    saveTradeToHistory: saveTradeToHistory,
    deleteTradeHistoryItem: deleteTradeHistoryItem,
    clearTradeHistory: clearTradeHistory,
    renderTradeHistory: renderTradeHistory,
    hydrateIcons: hydrateIcons,
    buildQueryString: buildQueryString,
    initThemeToggle: initThemeToggle,
    registerServiceWorker: registerServiceWorker
  };

  global.TWR = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
