import { inject, injectable } from "inversify";
import { INutritionistApplicationService } from "../../interfaces/nutritionist/INutriApplicationService";
import { IUserRepository } from "../../../repositories/interfaces/user/account/IUserRepository";
import { INutritionistProfileRepository } from "../../../repositories/interfaces/nutritionist/INutriProfileRepository";
import { TYPES } from "../../../types/types";
import { Types } from "mongoose";
import { uploadToCloudinary } from "../../../utils/cloudinaryUploads.util";
import { INotificationRepository } from "../../../repositories/interfaces/common/INotificationRepository";
import { CustomError } from "../../../utils/customError";
import { NutritionistApplicationDetailsDto } from "../../../dtos/nutritionist/form/nutri-details.dto";
import { NutritionistMapper } from "../../../mappers/nutritionist/form/nutritionist.mapper";
import {
  SubmitNutritionistApplicationDto,
  NutritionistFormDto,
} from "../../../dtos/nutritionist/form/nutri-form.dto";
import { NutritionistApplicationStatusDto } from "../../../dtos/nutritionist/form/nutri-status.dto";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { StatusCode } from "../../../enums/statusCode.enum";
import { ICertification } from "../../../models/nutritionistProfile.model";
import { NotificationType } from "../../../models/notification.model";

@injectable()
export class NutritionistApplicationService implements INutritionistApplicationService {
  constructor(
    @inject(TYPES.IUserRepository)
    private _userRepository: IUserRepository,

    @inject(TYPES.INotificationRepository)
    private _notificationRepository: INotificationRepository,

    @inject(TYPES.INutritionistProfileRepository)
    private _nutritionistProfileRepository: INutritionistProfileRepository,
  ) {}

  async getApplicationDetails(
    userId: string,
  ): Promise<NutritionistApplicationDetailsDto> {
    const nutritionist =
      await this._nutritionistProfileRepository.findByUserId(userId);
    if (!nutritionist) {
      throw new CustomError("Nutritionist profile not found");
    }
    return NutritionistMapper.toApplicationDetailsDto(nutritionist);
  }

  async submitApplication(
    dto: SubmitNutritionistApplicationDto,
  ): Promise<void> {
    const { userId, body, files } = dto;

    let parsedBody: NutritionistFormDto;

    try {
      parsedBody = {
        qualifications: JSON.parse(body.qualifications),
        experiences: JSON.parse(body.experiences),
        specializations: JSON.parse(body.specializations),
        languages: JSON.parse(body.languages),
        certifications: JSON.parse(body.certificationMeta ?? "[]"),
        bio: body.bio,
      };
    } catch {
      throw new CustomError(
        "Invalid application form data.",
        StatusCode.BAD_REQUEST,
      );
    }

    const validatedDto = await validateDto(NutritionistFormDto, parsedBody);

    const {
      qualifications,
      specializations,
      experiences,
      languages,
      bio,
      certifications,
    } = validatedDto;

    const existingProfile =
      await this._nutritionistProfileRepository.findByUserId(userId);

    let resumeUrl = existingProfile?.resumeUrl ?? "";

    if (files?.resume?.[0]) {
      const uploadRes = await uploadToCloudinary(
        files.resume[0],
        "nutritionist/resume",
      );

      resumeUrl = uploadRes.secureUrl;
    }

    if (!resumeUrl) {
      throw new CustomError("Resume is required.", StatusCode.BAD_REQUEST);
    }

    const existingCertificates = existingProfile?.certifications ?? [];
    const certificationFiles = files?.certifications ?? [];

    const usedFileIndexes = new Set<number>();

    for (const certificate of certifications) {
      const hasExistingUrl = Boolean(certificate.certificateUrl?.trim());
      const hasFileIndex = certificate.fileIndex !== undefined;

      // Exactly one source must be provided.
      if (hasExistingUrl === hasFileIndex) {
        throw new CustomError(
          `Provide either an existing certificate or a new file for ${certificate.name}.`,
          StatusCode.BAD_REQUEST,
        );
      }

      if (hasExistingUrl) {
        const existingCertificate = existingCertificates.find(
          (existing) => existing.certificateUrl === certificate.certificateUrl,
        );

        if (!existingCertificate) {
          throw new CustomError(
            `Invalid existing certificate for ${certificate.name}.`,
            StatusCode.BAD_REQUEST,
          );
        }
      }

      if (hasFileIndex) {
        const fileIndex = certificate.fileIndex!;

        if (
          fileIndex < 0 ||
          fileIndex >= certificationFiles.length ||
          usedFileIndexes.has(fileIndex)
        ) {
          throw new CustomError(
            `Invalid certificate file for ${certificate.name}.`,
            StatusCode.BAD_REQUEST,
          );
        }

        usedFileIndexes.add(fileIndex);
      }
    }


    if (usedFileIndexes.size !== certificationFiles.length) {
      throw new CustomError(
        "Some uploaded certificate files are not assigned to a certification.",
        StatusCode.BAD_REQUEST,
      );
    }

    const mappedCertifications: ICertification[] = await Promise.all(
      certifications.map(async (certificate) => {
        let certificateUrl: string;

        if (certificate.fileIndex !== undefined) {
          const certificateFile = certificationFiles[certificate.fileIndex];

          const uploadRes = await uploadToCloudinary(
            certificateFile,
            "nutritionist/certifications",
          );

          certificateUrl = uploadRes.secureUrl;
        } else {
          certificateUrl = certificate.certificateUrl!;
        }

        return {
          name: certificate.name,
          issuedBy: certificate.issuedBy,
          certificateUrl,
          ...(certificate.issuedAt && {
            issuedAt: certificate.issuedAt,
          }),
          ...(certificate.expiresAt && {
            expiresAt: certificate.expiresAt,
          }),
        };
      }),
    );

    const profile = {
      qualifications,
      specializations,
      experiences,
      languages,
      bio,
      resumeUrl,
      certifications: mappedCertifications,
    };

    const isReapplication = Boolean(existingProfile);

    if (existingProfile) {
      await this._nutritionistProfileRepository.updateByUserId(userId, {
        ...profile,
        applicationStatus: "pending",
        rejectionReason: "",
      });
    } else {
      await this._nutritionistProfileRepository.create({
        userId: new Types.ObjectId(userId),
        ...profile,
        applicationStatus: "pending",
        rejectionReason: "",
      });
    }

    const nutritionist = await this._userRepository.findById(userId);

    if (!nutritionist) {
      throw new CustomError("Nutritionist not found");
    }

    const adminId = process.env.ADMIN_ID;

    if (!adminId || !Types.ObjectId.isValid(adminId)) {
      throw new CustomError(
        "Admin configuration is invalid.",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    await this._notificationRepository.create({
      recipientId: new Types.ObjectId(adminId),
      senderId: nutritionist._id,
      type: NotificationType.INFO,
      title: isReapplication
        ? "Nutritionist Application Resubmitted"
        : "New Nutritionist Application",
      message: isReapplication
        ? `${nutritionist.fullName} resubmitted their nutritionist application for review.`
        : `${nutritionist.fullName} submitted a new nutritionist application for review.`,
      data: new Map<string, unknown>([
        ["applicantId", nutritionist._id.toString()],
      ]),
    });
  }

  async getApplicationStatus(
    userId: string,
  ): Promise<NutritionistApplicationStatusDto> {
    const nutritionist =
      await this._nutritionistProfileRepository.findByUserId(userId);
    if (!nutritionist) {
      throw new CustomError("Nutritionist profile not found");
    }
    return NutritionistMapper.toApplicationStatusDto(nutritionist);
  }
}
