export function formatHealthValue(value?: string): string {
  return value
    ? value
        .replace(/_/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "N/A";
}

export function getBMIStatus(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";

  return "Obese";
}

export function getBMIColor(bmi: number) {
  if (bmi < 18.5) {
    return {
      pill: "bg-amber-50 text-amber-700 border-amber-200",
      bar: "bg-amber-400",
    };
  }

  if (bmi < 25) {
    return {
      pill: "bg-emerald-50 text-emerald-700 border-emerald-200",
      bar: "bg-emerald-600",
    };
  }

  if (bmi < 30) {
    return {
      pill: "bg-amber-50 text-amber-700 border-amber-200",
      bar: "bg-amber-400",
    };
  }

  return {
    pill: "bg-rose-50 text-rose-700 border-rose-200",
    bar: "bg-rose-500",
  };
}
