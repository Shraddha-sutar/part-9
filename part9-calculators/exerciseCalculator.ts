// exerciseCalculator.ts
import { isNotNumber } from "./utils";

interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (hours: number[], target: number): Result => {
  const periodLength = hours.length;
  const trainingDays = hours.filter(h => h > 0).length;
  const average = hours.reduce((sum, h) => sum + h, 0) / periodLength;
  const success = average >= target;

  let rating = 1;
  let ratingDescription = "bad";

  if (average >= target) {
    rating = 3;
    ratingDescription = "great job";
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = "not too bad but could be better";
  }

  return { periodLength, trainingDays, success, rating, ratingDescription, target, average };
};

// Command-line execution
const args: string[] = process.argv.slice(2);

if (args.length >= 2) {
  const target = Number(args[0]);
  const hours = args.slice(1).map(Number);

  if (isNotNumber(target) || hours.some(isNotNumber)) {
    console.log("Provided values were not numbers!");
  } else {
    console.log(calculateExercises(hours, target));
  }
}
