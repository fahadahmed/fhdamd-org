import { useId } from "react";
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import styles from "./ConsentBanner.module.css";

export interface ConsentAction
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "type" | "className"> {
  label: string;
  /** `data-*` attributes, which TypeScript does not allow in object literals by default. */
  [dataAttribute: `data-${string}`]: string | undefined;
}

export interface ConsentBannerProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The heading; also the region's accessible name. */
  title: string;
  /** The explanation. Links are fine. */
  children: ReactNode;
  /**
   * The choices, in order. Every action has the same weight on purpose: neither answer is the
   * highlighted one. Extra props (`onClick`, `data-*`) go to the button, so a plain script can
   * drive a server-rendered banner without hydrating React.
   */
  actions: ConsentAction[];
}

/**
 * A fixed, labelled panel at the bottom of the viewport that asks before anything optional runs
 * (analytics, for example). Presentational only: show and hide it with the `hidden` attribute.
 * It is fixed, so showing it never shifts the page.
 */
export function ConsentBanner({ title, children, actions, className, ...rest }: ConsentBannerProps) {
  const titleId = useId();
  return (
    <section
      aria-labelledby={titleId}
      className={[styles.banner, className].filter(Boolean).join(" ")}
      {...rest}
    >
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <div className={styles.body}>{children}</div>
      <div className={styles.actions}>
        {actions.map(({ label, ...buttonProps }) => (
          <Button key={label} type="button" variant="ghost" className={styles.action} {...buttonProps}>
            {label}
          </Button>
        ))}
      </div>
    </section>
  );
}
