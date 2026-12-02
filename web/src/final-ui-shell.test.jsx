import React from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { readFileSync } from "node:fs";
import TopMenu, { applyFontSize } from "./top-menu/TopMenu";

beforeEach(() => { cleanup(); document.documentElement.style.removeProperty("--fs"); });

describe("final-UI shell controls", () => {
  it("keeps theme and text size in View, uses the Mock/Real segments and applies text sizing", async () => {
    const user = userEvent.setup();
    render(<TopMenu mode={{ value: "mock", realAvailable: false, realHint: "Mock only", onChange: () => {} }} theme={{ value: "light", onChange: () => {} }} fontSize={{ value: "M", onChange: applyFontSize }} />);
    const bar = screen.getByTestId("top-menu");
    expect(within(bar).getByTestId("mode-seg")).toBeTruthy();
    expect(within(bar).getByTestId("mode-real").getAttribute("aria-disabled")).toBe("true");
    expect(within(bar).queryByTestId("theme-select")).toBeNull();
    expect(within(bar).queryByTestId("font-select")).toBeNull();
    await user.click(within(bar).getByTestId("view-menu"));
    expect(screen.getByTestId("view-pop")).toBeTruthy();
    await user.click(screen.getByTestId("view-font-L"));
    expect(document.documentElement.style.getPropertyValue("--fs")).toBe("18px");
  });

  it("offers the supplied navigation in the phone sheet", async () => {
    const user = userEvent.setup();
    render(<TopMenu mode={{ value: "mock", onChange: () => {} }}><nav className="sheet__nav"><a href="#journey">Journey</a></nav></TopMenu>);
    await user.click(screen.getByTestId("menu-button"));
    expect(screen.getByTestId("menu-sheet")).toBeTruthy();
    expect(within(screen.getByTestId("menu-sheet")).getByRole("link", { name: "Journey" })).toBeTruthy();
  });

  it("keeps both Academy navigation anchors on distinct targets", () => {
    const source = readFileSync(`${process.cwd()}/src/App.jsx`, "utf8");
    expect((source.match(/href="#lessons"/g) || []).length).toBe(2);
    expect((source.match(/href="#journey"/g) || []).length).toBe(2);
    expect(source).toContain('className="aca-grid" id="journey"');
    expect(source).toContain('className="aca-main" id="lessons"');
  });

  it("keeps the dark-shell and navigation chrome neutral without red secondary actions or tracked uppercase labels", () => {
    const css = readFileSync(`${process.cwd()}/src/app.css`, "utf8");
    const required = [
      '.shell-bar .seg button { background-color: transparent; }',
      '.shell-bar .top-menu button.tbtn { color: var(--on-box); }',
      '.shell-bar a.shelf-link, .shell-bar a[data-testid="shelf-link"] { background: var(--control-bg, var(--surface)); color: var(--text); border: 1px solid var(--border); }',
      '.shell-bar a.shelf-link:hover, .shell-bar a[data-testid="shelf-link"]:hover { background: var(--surface-2); color: var(--text); border-color: var(--border); }',
    ];
    for (const rule of required) expect(css).toContain(rule);
    expect(css).not.toMatch(/text-transform:\s*uppercase/);
    expect(css).not.toMatch(/letter-spacing:\s*0\.0[56]em/);
  });
});
