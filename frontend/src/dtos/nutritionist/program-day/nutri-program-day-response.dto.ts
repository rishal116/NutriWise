import { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";
import { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";

export interface NutriProgramActivityResponseDTO {
  _id: string;
  category: ProgramActivityCategory;
  title: string;
  description?: string;
  instructions?: string;
  valueType: ActivityValueType;
  targetValue?: number;
  unit?: string;
  estimatedDurationMinutes?: number;
  scheduledTime?: string;
  options?: string[];
  scaleConfig?: {
    min: number;
    max: number;
    labels?: {
      value: number;
      label: string;
    }[];
  };
  isRequired: boolean;
  order: number;
}

export interface NutriProgramDayResponseDTO {
  userProgramDayId: string;
  userProgramId: string;
  dayNumber: number;
  title?: string;
  objective?: string;
  description?: string;
  activities: NutriProgramActivityResponseDTO[];
}
