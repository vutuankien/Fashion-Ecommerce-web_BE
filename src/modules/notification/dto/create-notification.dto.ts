import { NotificationType } from "@prisma/client";
import { Prisma } from "@prisma/client";

import {
    IsEnum,
    IsOptional,
    IsString,
    IsObject,
    MaxLength,
    IsNumber,
} from 'class-validator';

export class CreateNotificationDto {
    @IsNumber()
    userId!: number;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    title?: string;

    @IsString()
    @MaxLength(1000)
    message!: string;

    @IsEnum(NotificationType)
    type!: NotificationType;

    @IsOptional()
    @IsObject()
    data?: Prisma.InputJsonValue;
}