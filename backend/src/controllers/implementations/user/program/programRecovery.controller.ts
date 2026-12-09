import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { TYPES } from "../../../../types/types";
import { StatusCode } from "../../../../enums/statusCode.enum";

import type { IProgramRecoveryController } from "../../../interfaces/user/program/IProgramRecoveryController";
import type { IProgramRecoveryService } from "../../../../services/interfaces/user/program/IProgramRecoveryService";

import { asyncHandler } from "../../../../utils/asyncHandler";
import { sendResponse } from "../../../../utils/responseHandler";
import { PROGRAM_RECOVERY_MESSAGES } from "../../../../constants/user/program/program-recovery.messages";

@injectable()
export class ProgramRecoveryController implements IProgramRecoveryController {
  constructor(
    @inject(TYPES.IProgramRecoveryService)
    private readonly _programRecoveryService: IProgramRecoveryService,
  ) {}

  createRecoveryCheckout = asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.user!;
    const { programId } = req.body;

    const result = await this._programRecoveryService.createRecoveryCheckout(
      userId,
      programId,
    );

    sendResponse(
      res,
      StatusCode.OK,
      PROGRAM_RECOVERY_MESSAGES.CHECKOUT_SUCCESS,
      result,
    );
  });
}
