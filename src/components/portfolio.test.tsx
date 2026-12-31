import { configureStore } from "@reduxjs/toolkit";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import darkModeReducer from "@/store/darkMode/darkModeSlice";
import mobileMenuReducer from "@/store/mobileMenu/mobileMenuSlice";
import Contact from "./Contact";
import Navbar from "./Navbar";
import PageNoLongerExists from "./PageNoLongerExists";
import Sidebar from "./Sidebar";

const back = vi.fn();
vi.mock("next/router", () => ({
  useRouter: () => ({ query: { projectName: "100%-finished" }, back }),
}));
vi.mock("../images/profilePic.jpg", () => ({
  default: { src: "/profilePic.jpg", width: 500, height: 500 },
}));

function createStore() {
  return configureStore({
    reducer: {
      isDarkMode: darkModeReducer,
      isMobileMenuOpen: mobileMenuReducer,
    },
  });
}

function matchMedia(matches: boolean) {
  vi.stubGlobal("matchMedia", () => ({
    matches,
    media: "",
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

beforeEach(() => matchMedia(false));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("accessible controls", () => {
  it("labels the contact fields without changing the form destination", () => {
    render(<Provider store={createStore()}><Contact /></Provider>);

    expect(screen.getByRole("textbox", { name: "Name" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Email" })).toBeDefined();
    expect(screen.getByRole("textbox", { name: "Message" })).toBeDefined();
    const form = screen.getByRole("button", { name: "Send" }).closest("form");
    expect(form?.method).toBe("post");
    expect(form?.action).toMatch(/^https:\/\/formsubmit\.co\//);
  });

  it("toggles the theme using the desktop button", () => {
    render(<Provider store={createStore()}><Navbar /></Provider>);

    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeDefined();
  });

  it("toggles the theme from the mobile menu", () => {
    matchMedia(true);
    render(<Provider store={createStore()}><Navbar /><Sidebar /></Provider>);

    fireEvent.click(screen.getByRole("button", { name: "menu" }));
    fireEvent.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(screen.getByRole("button", { name: "Switch to dark mode" })).toBeDefined();
  });
});

it("displays already-decoded project names containing percent signs and goes back", () => {
  render(<PageNoLongerExists />);

  expect(screen.getByRole("heading", { name: "100% finished No Longer Exists" })).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "Initiate Rewind" }));
  expect(back).toHaveBeenCalledOnce();
});
