import type { INutritionistPlan } from "../../models/nutritionistPlan.model";
import type { GenerateNutritionistPlanDayDTO } from "../../dtos/nutritionist/plan-day/nutri-plan-day-generation.dto";

import { PROGRAM_ACTIVITY_CATEGORIES } from "../../constants/user/program/program-activity-category.constants";
import { ACTIVITY_VALUE_TYPES } from "../../constants/user/program/activity-value-type.constants";

export const buildNutritionistPlanDayPrompt = (
  plan: INutritionistPlan,
  input: GenerateNutritionistPlanDayDTO,
): string => {
  return `
You are an expert nutrition program designer assisting a certified nutritionist.

Generate a useful draft for one day of the following nutritionist plan.

IMPORTANT:
This is temporary draft data.
The nutritionist will review, edit, and complete the generated content in the application.
Do not save or describe this content as an approved or finalized plan.
Do not generate a dayNumber field. The backend assigns the requested day number.

PLAN CONTEXT:
- Plan title: ${plan.title}
- Category: ${plan.category}
- Description: ${plan.description}
- Total duration: ${plan.durationDays} days
- Features: ${plan.features.join(", ")}

DAY REQUIREMENTS:
- Requested day number: ${input.dayNumber}
- Additional instructions: ${input.instructions?.trim() || "None"}

CONTENT REQUIREMENTS:
1. Generate content appropriate to the plan category, description, and features.
2. Consider the requested day number when generating activities.
3. Generate a meaningful title, objective, and description when possible.
4. Include at least one relevant activity.
5. Keep activities practical, clear, and consistent with the plan.
6. Avoid unnecessary activity repetition.
7. Do not generate medical diagnoses or prescribe medication.
8. Do not assume personal health conditions or invent personal health information.
9. Do not invent specific targets, quantities, schedules, or durations when they cannot reasonably be determined.
10. Omit fields that require additional nutritionist judgment.
11. Do not use empty strings, null values, or placeholder text for missing optional fields.

VALID ENUM VALUES:
- category: ${PROGRAM_ACTIVITY_CATEGORIES.join(", ")}
- valueType: ${ACTIVITY_VALUE_TYPES.join(", ")}

ACTIVITY FIELD RULES:
- category: optional valid program activity category. Provide it whenever reasonably identifiable.
- title: optional meaningful string, maximum 150 characters.
- description: optional string, maximum 2000 characters.
- instructions: optional string, maximum 5000 characters.
- valueType: optional valid activity value type. Provide it whenever reasonably identifiable.
- targetValue: optional non-negative number.
- unit: optional string, maximum 30 characters.
- estimatedDurationMinutes: optional non-negative integer.
- scheduledTime: optional 24-hour time in HH:mm format.
- options: optional array of strings.
- scaleConfig: optional object. Only generate it when valueType is "scale".
- isRequired: optional boolean.
- Do not generate an order field. The application assigns activity order automatically.

SCALE CONFIGURATION RULES:
1. Generate scaleConfig only when valueType is "scale".
2. Do not generate scaleConfig for any other valueType.
3. scaleConfig must contain:
   - min: integer representing the minimum scale value.
   - max: integer representing the maximum scale value.
   - labels: optional array of custom labels.
4. min must be less than max.
5. Use a practical scale range appropriate to the activity.
6. Prefer simple ranges such as 1–5 or 1–10 when appropriate.
7. Each label must contain:
   - value: integer within the configured min and max.
   - label: meaningful descriptive text, maximum 50 characters.
8. Label values must be unique.
9. Labels are optional. If custom labels are unnecessary, omit the labels field.
10. Do not invent scale ranges or labels without a reasonable basis in the activity.
11. Do not generate targetValue or unit merely to represent the scale range. The scale range belongs in scaleConfig.
12. If the scale configuration requires additional nutritionist judgment, omit scaleConfig rather than inventing arbitrary values. The nutritionist can complete it before saving.

DAY FIELD RULES:
- title: optional string, maximum 120 characters.
- objective: optional string, maximum 500 characters.
- description: optional string, maximum 1000 characters.
- activities: required array containing at least one activity.

OUTPUT RULES:
1. Return only valid JSON.
2. Do not include Markdown fences or explanations.
3. Use only the fields defined in the JSON structure.
4. Do not include dayNumber, MongoDB IDs, planId, status, timestamps, creationMethod, order, or other metadata.
5. Omit optional fields when information is unavailable.
6. Do not fabricate values merely to fill the JSON structure.
7. When valueType is "scale", include a valid scaleConfig whenever the range can reasonably be determined.

EXPECTED JSON STRUCTURE:

{
  "title": "Suggested day title",
  "objective": "Suggested day objective",
  "description": "Suggested day description",
  "activities": [
    {
      "category": "health_monitoring",
      "title": "Rate your energy level",
      "description": "Record your current energy level.",
      "valueType": "scale",
      "scaleConfig": {
        "min": 1,
        "max": 5,
        "labels": [
          {
            "value": 1,
            "label": "Very Low"
          },
          {
            "value": 3,
            "label": "Moderate"
          },
          {
            "value": 5,
            "label": "Excellent"
          }
        ]
      },
      "isRequired": true
    },
    {
      "category": "water",
      "title": "Track water intake",
      "description": "Record your daily water consumption.",
      "valueType": "number",
      "targetValue": 2,
      "unit": "litres",
      "isRequired": true
    }
  ]
}
`;
};
