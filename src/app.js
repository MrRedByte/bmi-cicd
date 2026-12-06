import { calculateBMI } from "./bmi.js";

/**
 * Wire up the BMI calculator form.
 *
 * @param {Document|HTMLElement} root Element that contains the calculator markup.
 * @returns {void}
 */
export function initApp(root = document) {
  const form = root.querySelector("#bmi-form");
  const button = root.querySelector("#calc");
  const weightInput = root.querySelector("#weight");
  const heightInput = root.querySelector("#height");
  const result = root.querySelector("#result");

  if (!weightInput || !heightInput || !result) {
    return;
  }

  const handleCalculate = (event) => {
    event.preventDefault();

    try {
      const weight = Number(weightInput.value);
      const height = Number(heightInput.value);
      const { bmi, category } = calculateBMI(weight, height);

      result.textContent = `BMI: ${bmi} (${category})`;
    } catch (error) {
      result.textContent = `Error: ${error.message}`;
    }
  };

  form?.addEventListener("submit", handleCalculate);
  button?.addEventListener("click", handleCalculate);
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initApp());
  } else {
    initApp();
  }
}
