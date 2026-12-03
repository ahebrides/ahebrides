import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, within, act } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import SiteNav from "../components/SiteNav";

const Where = () => {
  const { pathname, hash } = useLocation();
  return <p data-testid="where">{pathname + hash}</p>;
};

const setup = (entry = "/about") =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <div id="root-like">
        <SiteNav />
        <Routes>
          <Route path="*" element={<Where />} />
        </Routes>
      </div>
    </MemoryRouter>
  );

describe("EXPLORE THE STUDIO. overlay (narrow layout)", () => {
  it("opens as a named dialog, discloses levels with buttons and navigates with links", async () => {
    setup();
    fireEvent.click(screen.getByRole("button", { name: /menu: explore the studio/i }));
    const dialog = await screen.findByRole("dialog", { name: /explore the studio/i });

    // Expanding is a button with aria-expanded; it does not navigate.
    const portfolio = within(dialog).getByRole("button", { name: /portfolio/i });
    expect(portfolio).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(portfolio);
    expect(portfolio).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByTestId("where").textContent).toBe("/about");

    // Projects in editorial order.
    const projectLinks = within(dialog)
      .getAllByRole("link")
      .filter((a) => /^\/portfolio#[a-z-]+$/.test(a.getAttribute("href") ?? ""))
      .map((a) => a.getAttribute("href"));
    expect(projectLinks.slice(0, 7)).toEqual([
      "/portfolio#ailleurs",
      "/portfolio#the-counter",
      "/portfolio#npcs",
      "/portfolio#de-tha-dol",
      "/portfolio#heavy-duty-remaster",
      "/portfolio#osaka-six",
      "/portfolio#erased",
    ]);

    // Chapters are disclosed one project at a time.
    const chapters = within(dialog).getByRole("button", { name: /show chapters of THE COUNTER\./i });
    fireEvent.click(chapters);
    expect(chapters).toHaveAttribute("aria-expanded", "true");
    const target = within(dialog).getByRole("link", { name: /character and visual development/i });
    expect(target).toHaveAttribute("href", "/portfolio#the-counter-visual-development");

    // Navigating closes the menu and changes the route.
    await act(async () => {
      fireEvent.click(target);
    });
    expect(screen.getByTestId("where").textContent).toBe("/portfolio#the-counter-visual-development");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("marks the current page and offers a direct link to every destination", async () => {
    setup("/motion");
    fireEvent.click(screen.getByRole("button", { name: /menu: explore the studio/i }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("link", { name: /go to motion/i })).toHaveAttribute("aria-current", "page");
    for (const label of ["Home", "About", "Portfolio", "Motion", "Case Studies", "Services", "The Index", "Contact"]) {
      expect(within(dialog).getByRole("link", { name: new RegExp(`^go to ${label}$`, "i") })).toBeInTheDocument();
    }
  });
});
