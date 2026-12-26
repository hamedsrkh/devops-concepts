import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";

test("home page shows the DevOps Concepts headline", () => {
  render(<Home />);

  const headline = screen.getByRole("heading", { level: 1 });

  expect(headline.textContent).toBe("DevOps Concepts");
});
