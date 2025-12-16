// bmiCalculator.ts
import { isNotNumber } from "./utils";

export const calculateBmi = (height: number, weight: number): string => {
  const heightInMeters = height / 100;
  const bmi = weight / (heightInMeters * heightInMeters);

  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal range";
  if (bmi < 30) return "Overweight";
  return "Obese";
};

// Command-line execution
const args: string[] = process.argv.slice(2);

if (args.length === 2) {
  const [heightArg, weightArg] = args;

  if (isNotNumber(heightArg) || isNotNumber(weightArg)) {
    console.log("Provided values were not numbers!");
  } else {
    console.log(calculateBmi(Number(heightArg), Number(weightArg)));
  }
}
