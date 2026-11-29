import React, { createRef } from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Button from "./Button";

describe("Button", () => {
  it("renders children with default type=button and handles click", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Post</Button>);

    const btn = screen.getByRole("button", { name: "Post" });
    expect(btn.getAttribute("type")).toBe("button");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables interaction and shows spinner when loading", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    );

    const btn = screen.getByRole("button", { name: "Saving" });
    expect(btn.disabled).toBe(true);
    expect(btn.getAttribute("aria-busy")).toBe("true");
    expect(screen.getByRole("progressbar")).toBeTruthy();

    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("forwards ref, icons, and custom className", () => {
    const ref = createRef();
    render(
      <Button
        ref={ref}
        variant="outline"
        size="sm"
        className="custom-btn"
        leftIcon={<span data-testid="left-icon">L</span>}
        rightIcon={<span data-testid="right-icon">R</span>}
      >
        Follow
      </Button>,
    );

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current.className).toContain("custom-btn");
    expect(screen.getByTestId("left-icon")).toBeTruthy();
    expect(screen.getByTestId("right-icon")).toBeTruthy();
  });

  it("renders icon variant as a button and handles click", () => {
    const onClick = vi.fn();
    render(
      <Button variant="icon" aria-label="Like" onClick={onClick}>
        <span>H</span>
      </Button>,
    );

    const btn = screen.getByRole("button", { name: "Like" });
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
