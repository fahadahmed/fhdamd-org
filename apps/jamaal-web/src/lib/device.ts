/**
 * Facts about the device frames that belong to jamaal-web's image pipeline: the image widths worth
 * generating for each device, and the height that goes with a width. The frame itself, its default
 * screen ratios and `deviceAspect` come from @fhdamd/threads.
 */
import type { DeviceType } from "@fhdamd/threads";

/** The height that goes with a width at an aspect ratio written "393 / 852". */
export function heightAt(aspect: string, width: number): number {
  const [w, h] = aspect.split("/").map((n) => Number(n.trim()));
  return Math.round((width * h) / w);
}

/** Widths (px) to generate for each device. Astro skips any larger than the source image. */
export const DEVICE_WIDTHS: Record<DeviceType, number[]> = {
  phone: [320, 480, 640, 786],
  duo: [320, 480, 640, 960],
  ipad: [480, 720, 1080, 1440],
  mac: [640, 960, 1280, 1600],
  watch: [160, 240, 320],
  widget: [320, 480, 640, 1092],
};

