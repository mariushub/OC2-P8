import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import LoginForm from "@/components/LoginForm";
import { login } from "@/lib/auth";

// The Server Action is replaced by a mock: these tests only check the form
vi.mock("@/lib/auth", () => ({ login: vi.fn() }));
const mockedLogin = vi.mocked(login);

afterEach(() => {
  cleanup();
  mockedLogin.mockReset();
});

/** Fills in both fields and clicks the submit button. */
function fillAndSubmit(email: string, password: string) {
  fireEvent.change(screen.getByLabelText("Adresse email"), { target: { value: email } });
  fireEvent.change(screen.getByLabelText("Mot de passe"), { target: { value: password } });
  fireEvent.click(screen.getByRole("button", { name: "Se connecter" }));
}

describe("LoginForm", () => {
  it("shows the email and password fields with their labels", () => {
    render(<LoginForm />);

    const email = screen.getByLabelText("Adresse email");
    const password = screen.getByLabelText("Mot de passe");

    expect(email.getAttribute("type")).toBe("email");
    expect(email.getAttribute("autocomplete")).toBe("email");
    // Hidden characters, and the browser can suggest the saved password
    expect(password.getAttribute("type")).toBe("password");
    expect(password.getAttribute("autocomplete")).toBe("current-password");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("sends the email and the password to the login action", async () => {
    mockedLogin.mockResolvedValue({ error: null, email: "" });
    render(<LoginForm />);

    fillAndSubmit("marie@example.com", "secret123");

    await waitFor(() => expect(mockedLogin).toHaveBeenCalledTimes(1));
    const formData = mockedLogin.mock.calls[0][1];
    expect(formData.get("email")).toBe("marie@example.com");
    expect(formData.get("password")).toBe("secret123");
  });

  it("shows the error message and keeps the email when the login fails", async () => {
    mockedLogin.mockResolvedValue({
      error: "Adresse email ou mot de passe incorrect.",
      email: "marie@example.com",
    });
    render(<LoginForm />);

    fillAndSubmit("marie@example.com", "wrong-password");

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe("Adresse email ou mot de passe incorrect.");

    const email = screen.getByLabelText("Adresse email") as HTMLInputElement;
    const password = screen.getByLabelText("Mot de passe") as HTMLInputElement;
    expect(email.value).toBe("marie@example.com");
    expect(password.value).toBe("");
    // The fields are marked as invalid and linked to the message
    expect(email.getAttribute("aria-invalid")).toBe("true");
    expect(password.getAttribute("aria-describedby")).toBe(alert.id);
  });
});
