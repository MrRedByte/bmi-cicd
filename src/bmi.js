/**
 * Calculate BMI and its WHO category.
 *
 * @param {number} weightKg Weight in kilograms.
 * @param {number} heightCm Height in centimetres.
 * @returns {{ bmi: number, category: string }}
 */
export function calculateBMI(weightKg, heightCm) {
  if (
    !Number.isFinite(weightKg) ||
    !Number.isFinite(heightCm) ||
    weightKg <= 0 ||
    heightCm <= 0
  ) {
    throw new Error("Weight and height must be positive numbers");
  }

  const heightMeters = heightCm / 100;
  const rawBmi = weightKg / (heightMeters * heightMeters);
  const bmi = Math.round(rawBmi * 10) / 10;

  let category = "Obese";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  }

  return { bmi, category };
}
