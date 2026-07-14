import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SettingsForm from "./SettingsForm";

function fillValidForm() {
  return {
    displayName: screen.getByLabelText(/display name/i),
    email: screen.getByLabelText(/email/i),
    notificationFrequency: screen.getByLabelText(/notification frequency/i),
    bio: screen.getByLabelText(/bio/i),
    save: screen.getByRole("button", { name: /save/i }),
  };
}

describe("SettingsForm", () => {
  beforeEach(() => {
    vi.spyOn(console, "log").mockImplementation(() => {});
  });

  it("renders every field with an accessible label", () => {
    render(<SettingsForm />);
    expect(screen.getByLabelText(/display name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/notification frequency/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/bio/i)).toBeInTheDocument();
  });

  it("disables Save on initial render", () => {
    render(<SettingsForm />);
    expect(screen.getByRole("button", { name: /save/i })).toBeDisabled();
  });

  it("shows a validation error for an invalid email and keeps Save disabled", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);
    const { email, save } = fillValidForm();

    await user.type(email, "gomo@");
    await user.tab();

    const error = await screen.findByText(
      /please enter a valid email address/i,
    );
    expect(error).toBeInTheDocument();
    expect(email).toHaveAttribute("aria-describedby", error.id);
    expect(save).toBeDisabled();
  });

  it("shows a validation error for a too-short display name and keeps Save disabled", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);
    const { displayName, save } = fillValidForm();

    await user.type(displayName, "A");
    await user.tab();

    const error = await screen.findByText(/must be at least 2 characters/i);
    expect(error).toBeInTheDocument();
    expect(save).toBeDisabled();
  });

  it("shows a validation error when bio exceeds 200 characters", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);
    const { bio, save } = fillValidForm();

    await user.type(bio, "a".repeat(201));
    await user.tab();

    const error = await screen.findByText(
      /must be 200 characters or fewer/i,
    );
    expect(error).toBeInTheDocument();
    expect(save).toBeDisabled();
  });

  it("requires a display name and an email", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);
    const { displayName, email, save } = fillValidForm();

    await user.click(displayName);
    await user.tab();
    await user.click(email);
    await user.tab();

    expect(await screen.findByText(/display name is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(save).toBeDisabled();
  });

  it("enables Save once every field is valid, logs the payload, and shows a success message on submit", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);
    const { displayName, email, notificationFrequency, bio, save } =
      fillValidForm();

    await user.type(displayName, "Gomolemo");
    await user.type(email, "gomo@example.com");
    await user.selectOptions(notificationFrequency, "Weekly");
    await user.type(bio, "Hello there");

    expect(save).toBeEnabled();

    await user.click(save);

    expect(console.log).toHaveBeenCalledWith({
      displayName: "Gomolemo",
      email: "gomo@example.com",
      notificationFrequency: "Weekly",
      bio: "Hello there",
    });
    expect(await screen.findByText(/settings saved/i)).toBeInTheDocument();
  });

  it("never submits while invalid", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);
    const { email, save } = fillValidForm();

    await user.type(email, "not-an-email");
    await user.tab();
    expect(save).toBeDisabled();

    // Attempting to submit the underlying form directly (e.g. via Enter)
    // must not invoke the submit handler's success path while invalid.
    await user.type(email, "{Enter}");

    expect(console.log).not.toHaveBeenCalled();
    expect(screen.queryByText(/settings saved/i)).not.toBeInTheDocument();
  });
});
