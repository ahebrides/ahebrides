import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Portfolio from "../pages/Portfolio";

const renderPortfolio = (entry = "/portfolio") =>
  render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </MemoryRouter>
  );

const section = (id: string) => document.getElementById(id) as HTMLElement;

describe("Portfolio filter and project navigation", () => {
  it("reveals a project hidden by the active filter when it is chosen from the index", async () => {
    renderPortfolio();
    fireEvent.click(screen.getByRole("button", { name: "Fashion & Campaigns" }));
    expect(section("npcs").hidden).toBe(true);

    const indexNav = screen.getByRole("navigation", { name: "Project index" });
    const link = Array.from(indexNav.querySelectorAll("a")).find((a) => a.getAttribute("href") === "/portfolio#npcs")!;
    await act(async () => {
      fireEvent.click(link);
    });
    expect(section("npcs").hidden).toBe(false);
  });

  it("still lets a filter hide the project named in the current URL hash", () => {
    renderPortfolio("/portfolio#npcs");
    expect(section("npcs").hidden).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "Fashion & Campaigns" }));
    expect(section("npcs").hidden).toBe(true);
  });

  it("reveals the target of a direct deep link", () => {
    renderPortfolio("/portfolio#erased");
    expect(section("erased").hidden).toBe(false);
  });
});
