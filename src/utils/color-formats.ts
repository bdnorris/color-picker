import { Color } from '@urcolor/core';

export interface ColorFormats {
  hex: string;
  rgb: string;
  hsl: string;
}

export function parseColor(value: string): Color | null {
  return Color.parse(value);
}

export function formatColor(color: Color): ColorFormats {
  const srgb = color.to('srgb').coords;
  const hsl = color.to('hsl').coords;
  const red = Math.round((srgb[0] ?? 0) * 255);
  const green = Math.round((srgb[1] ?? 0) * 255);
  const blue = Math.round((srgb[2] ?? 0) * 255);
  const hue = roundToTwoDecimals(hsl[0] ?? 0);
  const saturation = roundToTwoDecimals((hsl[1] ?? 0) * 100);
  const lightness = roundToTwoDecimals((hsl[2] ?? 0) * 100);

  return {
    hex: color.toString('hex'),
    rgb: `rgb(${red}, ${green}, ${blue})`,
    hsl: `hsl(${hue}, ${saturation}%, ${lightness}%)`,
  };
}

export function formatColorValue(value: string): ColorFormats | null {
  const color = parseColor(value);
  return color ? formatColor(color) : null;
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return copyTextFallback(value);
  }
}

function copyTextFallback(value: string): boolean {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.insetInlineStart = '-9999px';
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  return copied;
}

function roundToTwoDecimals(value: number) {
  return Math.round(value * 100) / 100;
}
