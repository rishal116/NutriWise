import { IsMongoId, IsNotEmpty } from "class-validator";

export class GetClientProgramHealthParamsDTO {
  @IsNotEmpty()
  @IsMongoId()
  clientId!: string;

  @IsNotEmpty()
  @IsMongoId()
  userProgramId!: string;
}
