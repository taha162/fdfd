"use client";

import { Component, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Rendered instead of the 3D world if it throws (e.g. WebGL init fails). */
  fallback: ReactNode;
};

type State = { failed: boolean };

/**
 * Isolates the decorative WebGL layer from the rest of the page.
 *
 * The 3D world is a pure enhancement — it must never be able to take the site
 * down. Any error thrown while creating the context, building the environment
 * map, or initialising post-processing (the failure points seen on some
 * mobile GPUs / older Safari) is caught here and the site falls back to the
 * lightweight CSS atmosphere. This is the root-cause containment: an optional
 * layer cannot crash a required one.
 */
export class WebglBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    // Surfaced for monitoring; the user still gets a working page.
    console.warn("3D world disabled after a WebGL error:", error);
    document.documentElement.removeAttribute("data-world");
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
