import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import DeleteAccountInfoPage from "./DeleteAccountInfoPage";

const auth = vi.hoisted(() => ({ value: { isAuthenticated: false } }));
vi.mock("../../context/useAuth", () => ({ default: () => auth.value }));

const Landing = () => {
  const location = useLocation();
  return (
    <p>
      At {location.pathname}{" "}
      {(location.state as { authPage?: string } | null)?.authPage}
    </p>
  );
};

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={["/delete-account"]}>
      <Routes>
        <Route path="/delete-account" element={<DeleteAccountInfoPage />} />
        <Route path="/" element={<Landing />} />
        <Route path="/profile" element={<Landing />} />
      </Routes>
    </MemoryRouter>,
  );

describe("DeleteAccountInfoPage", () => {
  beforeEach(() => {
    auth.value = { isAuthenticated: false };
  });

  it("shows what Google Play requires without signing in", () => {
    renderPage();
    screen.getByRole("heading", { name: "Delete your PMU Forms account" });
    screen.getByRole("heading", { name: "What is deleted" });
    screen.getByRole("heading", { name: "What is kept, and for how long" });
    expect(screen.getByText(/contact@pmuforms\.com/)).toBeTruthy();
  });

  it("sends signed-out visitors to log in", async () => {
    renderPage();
    await userEvent.click(
      screen.getByRole("button", { name: "Sign in to delete" }),
    );
    screen.getByText("At / login");
  });

  it("sends signed-in owners to Settings", async () => {
    auth.value = { isAuthenticated: true };
    renderPage();
    await userEvent.click(screen.getByRole("button", { name: "Go to Settings" }));
    screen.getByText(/At \/profile/);
  });
});
