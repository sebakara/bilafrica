import { act, fireEvent, render, screen } from "@testing-library/react";
import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PageTransition } from "@/components/layout/PageTransition";

function Shell() {
  return (
    <>
      <Link to="/about">About</Link>
      <PageTransition />
    </>
  );
}

function renderApp() {
  return render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<h1>Home page</h1>} />
          <Route path="/about" element={<h1>About page</h1>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe("page transitions", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    window.matchMedia = vi.fn().mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia;
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("keeps the current page visible while it fades out, then shows the next page", () => {
    renderApp();

    fireEvent.click(screen.getByRole("link", { name: "About" }));

    expect(screen.getByRole("heading", { name: "Home page" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "About page" })).not.toBeInTheDocument();
    expect(document.querySelector(".page-transition")).toHaveClass("is-leaving");

    act(() => {
      vi.advanceTimersByTime(240);
    });

    expect(screen.getByRole("heading", { name: "About page" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Home page" })).not.toBeInTheDocument();
    expect(document.querySelector(".page-transition")).not.toHaveClass("is-leaving");
    expect(window.scrollTo).toHaveBeenCalled();
  });
});
