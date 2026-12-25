---
name: "Terracotta Desk"
description: "A warm, approachable, and high-clarity light-mode design system for Trade with Ronnn's beginner-friendly Forex position calculator."
---

## Overview

**Terracotta Desk** is built for **Trade with Ronnn**, a straightforward Forex position size, stop loss, and take profit calculator designed so beginners and everyday traders can size trades with confidence. Instead of dark, intimidating trading terminals, it uses warm paper-toned surfaces, crisp neo-grotesque typography, and tabular monospace figures to make every calculation effortless to read.

The visual style blends **Warm Minimalism** with **Tonal Layering**: generous whitespace, soft 16px rounded cards, and clear numbered steps that guide the user from pair selection to position summary without jargon or visual clutter.

## Colors

The palette pairs a warm **Terracotta Amber** primary (`#903F00` / `#B45309`) with a calm **Deep Teal** secondary (`#006A63`) for profit targets and positive confirmations, resting on warm off-white paper surfaces (`#FBF9F6` and `#FFFFFF`).

- **Primary:** Warm terracotta amber for primary actions, active step indicators, and lot size emphasis.
- **Secondary:** Deep teal for Take Profit (TP) targets and favorable risk-reward indicators.
- **Error:** Clear crimson (`#BA1A1A`) reserved strictly for Stop Loss (SL) risk indicators and validation errors.
- **Surfaces:** Layered warm neutrals (`surface` → `surface-container-low` → `surface-container-lowest`) that separate input groups and results without heavy borders.

```yaml
colors:
  light:
    primary: "#903F00"
    on-primary: "#FFFFFF"
    primary-container: "#B45309"
    on-primary-container: "#FFF1EB"
    secondary: "#006A63"
    on-secondary: "#FFFFFF"
    secondary-container: "#99EFE5"
    on-secondary-container: "#006F67"
    tertiary: "#005998"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0072C0"
    on-tertiary-container: "#EEF3FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9F6"
    on-background: "#1B1C1A"
    surface: "#FBF9F6"
    surface-dim: "#DBDAD7"
    surface-bright: "#FBF9F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F0"
    surface-container: "#EFEEEB"
    surface-container-high: "#EAE8E5"
    surface-container-highest: "#E4E2DF"
    on-surface: "#1B1C1A"
    surface-variant: "#FADDCE"
    on-surface-variant: "#564338"
    outline: "#897267"
    outline-variant: "#DDC1B3"
    inverse-surface: "#30312F"
    inverse-on-surface: "#F2F0ED"
    inverse-primary: "#FFB68E"
  dark:
    primary: "#FFB68E"
    on-primary: "#532200"
    primary-container: "#B45309"
    on-primary-container: "#FFF1EB"
    secondary: "#80D5CB"
    on-secondary: "#003733"
    secondary-container: "#007068"
    on-secondary-container: "#9AF0E5"
    tertiary: "#9FCAFF"
    on-tertiary: "#003259"
    tertiary-container: "#0072C0"
    on-tertiary-container: "#EEF3FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131412"
    on-background: "#E4E2DF"
    surface: "#131412"
    surface-dim: "#131412"
    surface-bright: "#393938"
    surface-container-lowest: "#0E0E0D"
    surface-container-low: "#1B1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#2A2A28"
    surface-container-highest: "#343533"
    on-surface: "#E4E2DF"
    surface-variant: "#564338"
    on-surface-variant: "#DDC1B3"
    outline: "#A48C7F"
    outline-variant: "#564338"
    inverse-surface: "#E4E2DF"
    inverse-on-surface: "#30312F"
    inverse-primary: "#9B4500"
```

## Typography

**Instrument Sans** drives all headlines, labels, and explanatory copy with clean neo-grotesque proportions and high legibility at small sizes. **IBM Plex Mono** is reserved for calculated numbers—lot size, pip values, account balances, and risk-reward ratios—ensuring tabular alignment and instant scannability.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-lg:
    fontFamily: "IBM Plex Mono"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.5px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a centered **Fixed-Max-Width Container** (max `920px` on desktop) resting on a `1280px` viewport, with generous breathing room around the main calculator card. On smaller screens, multi-column step rows stack cleanly into a single column. A strict `4px` / `8px` spacing scale keeps form fields, step headers, and result tiles aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layering** paired with **Soft Ambient Shadows**:

- The page canvas sits on `surface` (`#FBF9F6`).
- The primary calculator card sits on `surface-container-lowest` (`#FFFFFF`) with a soft, diffused ambient shadow (`0 12px 32px -8px rgba(27, 28, 26, 0.06)`).
- Inner grouping areas (such as the Position Summary panel and quick-example strip) use `surface-container-low` (`#F5F3F0`) without heavy borders.
- Inputs use `surface-container-lowest` with a subtle `1px` `outline-variant` stroke that deepens to `primary` on focus.

## Shapes

Soft, approachable geometry defines every surface: **16px** (`lg`) for the main calculator card and summary panels, **10px** (`DEFAULT`) for inputs, dropdowns, and action buttons, and **full pill** (`9999px`) for step badges and quick-preset chips.

```yaml
rounded:
  sm: 4px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and functional. Input focus rings, button hover states, and result value updates transition in `150ms` with `ease-out`. Nothing loops or bounces; `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Straightforward, encouraging, and beginner-friendly. Explain what each number means in plain language without complex trading jargon.
- **Capitalisation:** Sentence case for labels, helper text, and buttons; title case only for the brand headline **"Trade with Ronnn."** and currency pair codes (`EUR/USD`, `XAU/USD`).
- **Labels & instructions:** Every input has a clear label and a one-line plain-English hint (e.g., *"Your total trading balance in USD"*). Action buttons use clear verbs (*"Reset Calculator"*).
- **Numbers & units:** Always format currency with `$` and commas (`$1,000`), lot sizes to two decimal places (`0.10` or `0.1`), and distances in `pips`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Select** → `@components/select.html` — `select-native`, `select-custom`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
