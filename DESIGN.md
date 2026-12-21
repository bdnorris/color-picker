---
name: Color Picker Quasar Trial
description: A sparse Quasar notebook for picking a color, reading its values, and saving a short palette.
colors:
  primary: "#1976d2"
  surface: "#fff"
  text: "#1d1d1d"
  border: "rgb(29 29 29 / 0.16)"
  dark: "#1d1d1d"
  surface-dark: "#121212"
  text-dark: "#fff"
  border-dark: "rgb(255 255 255 / 0.16)"
typography:
  title:
    fontFamily: "IBM Plex Sans Condensed, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.01em"
  heading:
    fontFamily: "IBM Plex Sans Condensed, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "IBM Plex Sans Condensed, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "IBM Plex Sans Condensed, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
  value:
    fontFamily: "IBM Plex Sans Condensed, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  swatch: "0.5rem"
  pill: "9999px"
  round: "50%"
spacing:
  xs: "0.25rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.25rem"
components:
  header:
    backgroundColor: "{colors.primary}"
    textColor: "#fff"
    height: "3rem"
  readout:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    padding: "1rem 1.25rem 1.25rem"
  button-copy:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    height: "1.5rem"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#fff"
    height: "1.5rem"
  swatch:
    rounded: "{rounded.swatch}"
    size: "3.5rem"
---

# Design System: Color Picker Quasar Trial

## Overview

**Creative North Star: "The Picker Notebook"**

This is a working notebook for one job: pick a color, read it, and keep a short list. The page stays quiet so the color plane can carry the hue. Chrome is Quasar’s own header, drawer, list, and buttons, set in IBM Plex Sans Condensed and kept to the weights the trial actually loaded.

Light surfaces are Paper under Ink, divided by Hairline. Dark surfaces follow Quasar Dark: Night Page under white type, with the same Hairline logic inverted. Quasar Blue stays on the header and primary actions in both modes. The notebook does not add a second theme switcher; Quasar’s Dark plugin follows the OS preference.

**Key Characteristics:**
- Color plane first, readout and palette as the written record
- IBM Plex Sans Condensed at 400, 600, and 700, italic only at 400
- Quasar Blue header and primary actions on Paper or Night Page
- Hairline borders, one elevated header, otherwise flat
- Dark surfaces come from Quasar Dark in `auto` mode

## Colors

A restrained notebook palette: one Quasar Blue, Paper and Ink in light mode, Night Page and white type in dark mode.

### Primary
- **Quasar Blue** (#1976d2): Header bar, Palette control on that bar, and the Back to picker action.

### Neutral
- **Paper** (#fff): Light page, drawer, readout, and 404 surface (`--surface`).
- **Ink** (#1d1d1d): Light body text, labels, and copy actions (`--text`).
- **Hairline** (rgb(29 29 29 / 0.16)): Light readout edge and other token borders (`--border`).
- **Night Page** (#121212): Dark page and custom surfaces (`--surface` under `body.body--dark`; Quasar `$dark-page`).
- **Dark Component** (#1d1d1d): Quasar `$dark` for dark-mode component fills.
- **Dark Type** (#fff): Dark body text (`--text` under `body.body--dark`).
- **Dark Hairline** (rgb(255 255 255 / 0.16)): Dark token borders (`--border` under `body.body--dark`).

### Named Rules
**The Paper and Ink Rule.** Custom surfaces use `--surface`, `--text`, and `--border`. Do not hardcode a second light or dark pair in components.

**The Quasar Dark Rule.** Dark mode is Quasar Dark with `dark: 'auto'`. Style dark surfaces through `body.body--dark`, not a separate theme class.

## Typography

**Title / Body Font:** IBM Plex Sans Condensed, with `sans-serif` fallback.

The trial loads regular, semibold, and bold, plus italic regular. Quasar remaps unused lighter and heavier weights onto those three.

### Hierarchy
- **Title** (400, 1.3125rem, 1.5, 0.01em): App header name.
- **Heading** (600, 1rem, 1.3): Current color.
- **Body** (400, 0.875rem, 1.5): Default UI text and empty-palette copy.
- **Label** (600, 0.875rem, 1.4): Lightness, Hex, RGB, HSL, and Copy.
- **Value** (400, 0.95rem, tabular nums): Hex, RGB, and HSL readings.

## Layout

The picker is a full-width column under a 3rem header: color plane, then readout. The palette sits in a 300px left drawer that stays open from the Quasar `show-if-above` breakpoint. Below 600px the readout drops the swatch and stacks. The plane keeps a 10rem floor (`--plane-min`) and the page scrolls when the viewport is short. Touch targets grow from 1.5rem to 2.75rem on coarse pointers.

## Elevation & Depth

The header is the only lifted bar. Drawer, readout, and 404 stay flat. Separation is a Hairline, not a card stack. Picker and lightness thumbs use a small offset shadow so they stay visible on the color field.

**Shadow Vocabulary**
- **Header lift:** Quasar `elevated` header shadow.
- **Thumb edge:** `0 0 0 1px rgb(0 0 0 / 0.3), 0 2px 4px rgb(0 0 0 / 0.3)`.
- **Swatch inset:** `inset 0 0 0 1px rgb(0 0 0 / 0.16)`.

## Shapes

Swatches use a gently curved 0.5rem corner. Thumbs, the add control, and the Palette button are round. Tracks are pills. The drawer edge is a straight Quasar border.

## Components

### Header
Quasar Blue bar, white title, round Palette icon button at 2.25rem (2.75rem on coarse pointers).

### Palette drawer
Paper or Night Page list titled My Palette in Ink or Dark Type. Empty copy sits under that title. Each row shows a rounded swatch, hex, RGB, HSL, Copy hex, and Remove.

### Color plane
Full remaining width and height above the readout. White-ring thumb. Add to palette is a 56px round control tinted with the live color.

### Lightness slider
Pill track with a 1.5rem thumb (2.75rem on coarse pointers). Thumb fill follows `--surface`.

### Readout
Swatch plus Current color, Lightness, and Hex / RGB / HSL rows with Copy. Status line sits under the rows.

### Buttons
Copy is a flat text action in Ink or Dark Type. Back to picker is an unelevated Quasar Blue button. Minimum target is 1.5rem, 2.75rem on coarse pointers.

### 404
Same surface and type as the notebook, with Page not found and Back to picker.

## Do's and Don'ts

### Do:
- **Do** keep custom surfaces on `--surface`, `--text`, and `--border`.
- **Do** let Quasar Dark `auto` follow `prefers-color-scheme`.
- **Do** keep IBM Plex Sans Condensed at 400, 600, and 700.
- **Do** keep the header as the only elevated chrome.

### Don't:
- **Don't** add a second dark-mode toggle beside Quasar Dark.
- **Don't** hardcode Paper or Ink on components that already have tokens.
- **Don't** introduce unused Quasar secondary or accent colors into this notebook.
- **Don't** restore starter 404 chrome or extra trial routes.
