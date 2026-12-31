import { describe, expect, it } from "vitest";
import { heightAt, DEVICE_WIDTHS } from "./device";

describe("DEVICE_WIDTHS", () => {
  it("lists ascending widths for every type", () => {
    expect(Object.keys(DEVICE_WIDTHS).sort()).toEqual(["duo", "ipad", "mac", "phone", "watch", "widget"]);
    for (const widths of Object.values(DEVICE_WIDTHS)) {
      expect(widths.length).toBeGreaterThan(1);
      expect([...widths].sort((a, b) => a - b)).toEqual(widths);
    }
  });
});

describe("heightAt", () => {
  it("scales a screen ratio to a width", () => {
    expect(heightAt("393 / 852", 300)).toBe(650);
    expect(heightAt("1200/630", 600)).toBe(315);
  });
});
