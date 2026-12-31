import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import styles from "./DeviceFrame.module.css";

export type DeviceType = "phone" | "duo" | "ipad" | "mac" | "watch" | "widget";

/** Screen width / height as a CSS `aspect-ratio` value. A widget has no screen: it sizes to its image. */
export const DEVICE_ASPECT: Record<DeviceType, string | null> = {
  phone: "393 / 852",
  duo: "673 / 952",
  ipad: "1194 / 834",
  mac: "1280 / 800",
  watch: "208 / 248",
  widget: null,
};

export function deviceAspect(type: DeviceType, override?: string): string | null {
  return override ?? DEVICE_ASPECT[type];
}

export interface DeviceFrameProps extends HTMLAttributes<HTMLDivElement> {
  type: DeviceType;
  /**
   * The screen: normally one `<img>` (or `<picture>`), which fills the screen. Give it `alt` text
   * that describes what is on the screen; the frame itself is decoration. Responsive images,
   * `loading` and `sizes` are the app's call, so the frame works with any image pipeline.
   */
  children: ReactNode;
  /** Hardware colour of the bezel. It does not follow the theme, because the device does not. */
  bezel?: string;
  /** Overrides the screen ratio, for example the open iPhone Duo or a wider iPad. */
  aspect?: string;
  /** Which part of a tall screenshot to show (a CSS `object-position`). Default: the top. */
  position?: string;
  /** A short label above the device, such as "Coming soon". */
  badge?: string;
}

/**
 * A screenshot in a device frame: iPhone, iPhone Duo, iPad, Mac, Apple Watch, or a bare widget.
 * The frame fills the width of its container and everything inside it scales with container query
 * units, so it needs no breakpoints, JavaScript or `zoom`.
 */
export function DeviceFrame({
  type,
  children,
  bezel,
  aspect,
  position = "top",
  badge,
  className,
  style,
  ...rest
}: DeviceFrameProps) {
  const ratio = deviceAspect(type, aspect);
  const vars = {
    ...(ratio ? { "--th-device-ratio": ratio } : {}),
    ...(bezel ? { "--th-device-bezel": bezel } : {}),
    "--th-device-position": position,
    ...style,
  } as CSSProperties;

  return (
    <div
      data-device={type}
      className={[styles.device, styles[type], className].filter(Boolean).join(" ")}
      style={vars}
      {...rest}
    >
      {badge && <span className={styles.badge}>{badge}</span>}
      {type === "widget" ? (
        <div className={styles.widgetImage}>{children}</div>
      ) : (
        <div className={styles.body}>
          <div className={styles.screen}>{children}</div>
        </div>
      )}
      {type === "mac" && <div className={styles.macBase} aria-hidden="true" />}
    </div>
  );
}
