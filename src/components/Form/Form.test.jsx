import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import Form from "./Form";
import FormInput from "./FormInput";

const TestForm = ({ onSubmit }) => {
  const methods = useForm({
    defaultValues: { username: "" },
  });

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <FormInput
        name="username"
        label="Username"
        rules={{ required: "Username is required" }}
      />
      <button type="submit">Submit</button>
    </Form>
  );
};

describe("Form & FormInput", () => {
  it("shows validation error when required field is empty", async () => {
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe("Username is required");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits form values when validation passes", async () => {
    const onSubmit = vi.fn();
    render(<TestForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText("Username"), {
      target: { value: "fungram_user" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });
    expect(onSubmit.mock.calls[0][0]).toEqual({ username: "fungram_user" });
  });
});
