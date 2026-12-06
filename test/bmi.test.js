import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";

import { initApp } from "../src/app.js";
import { calculateBMI } from "../src/bmi.js";

const pageHtml = readFileSync("src/index.html", "utf8");
const bodyMarkup = pageHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";

describe("calculateBMI", () => {
  it("calculates BMI and rounds it to one decimal place", () => {
    expect(calculateBMI(70, 175)).toEqual({
      bmi: 22.9,
      category: "Normal weight",
    });
  });

  it.each([
    [50, 175, "Underweight"],
    [80, 175, "Overweight"],
    [100, 175, "Obese"],
    [70, 175, "Normal weight"],
  ])("classifies %s kg at %s cm as %s", (weight, height, category) => {
    expect(calculateBMI(weight, height).category).toBe(category);
  });

  it.each([
    [18.5, "Normal weight"],
    [25, "Overweight"],
    [30, "Obese"],
  ])("applies the WHO threshold at BMI %s", (weight, category) => {
    expect(calculateBMI(weight, 100)).toEqual({
      bmi: weight,
      category,
    });
  });

  it.each([
    [0, 175],
    [-70, 175],
    [70, 0],
    [70, -175],
    [Number.NaN, 175],
    [70, Number.NaN],
  ])("throws for invalid inputs (%s kg, %s cm)", (weight, height) => {
    expect(() => calculateBMI(weight, height)).toThrow(
      "Weight and height must be positive numbers",
    );
  });
});

describe("BMI calculator UI", () => {
  beforeEach(() => {
    document.body.innerHTML = bodyMarkup;
    initApp();
  });

  it("renders the calculated BMI when the form is submitted", () => {
    document.querySelector("#weight").value = "70";
    document.querySelector("#height").value = "175";

    document.querySelector("#calc").click();

    expect(document.querySelector("#result").textContent).toBe(
      "BMI: 22.9 (Normal weight)",
    );
  });

  it("renders a validation error for invalid input", () => {
    document.querySelector("#weight").value = "0";
    document.querySelector("#height").value = "175";

    document.querySelector("#calc").click();

    expect(document.querySelector("#result").textContent).toBe(
      "Error: Weight and height must be positive numbers",
    );
  });
});
