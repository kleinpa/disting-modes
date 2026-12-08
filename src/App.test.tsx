import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";
import modes from "./DistingModes";

describe("App", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
  });

  it("renders header and all Disting modes on home route", () => {
    render(<App />);
    expect(screen.getByText("disting-cards")).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(modes.length);
  });

  it("filters modes when typing in the search box", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("search");
    fireEvent.change(input, { target: { value: "vocoder" } });
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThan(0);
    expect(images.length).toBeLessThan(modes.length);
    expect(screen.getByAltText("Vocoder")).toBeInTheDocument();
  });

  it("picks 2 random non-boring modes when clicking RND2", () => {
    render(<App />);
    fireEvent.click(screen.getByText("RND2"));
    expect(window.location.pathname).toMatch(/^\/show\/[a-z0-9]+-[a-z0-9]+$/);
    expect(screen.getAllByRole("img")).toHaveLength(2);
  });
});
