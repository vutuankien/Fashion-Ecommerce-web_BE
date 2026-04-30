import { NotificationType } from "@prisma/client";
import { Type } from "class-transformer";
import { IsOptional, IsInt, IsEnum, IsString } from "class-validator";
import { Transform } from "stream";

export class GetNotificationsDto {

    @Type(() => Number)
    @IsOptional()
    @IsInt()
    page?: number;

    @Type(() => Number)
    @IsOptional()
    @IsInt()
    
    limit?: number
    @IsOptional()
    unreadOnly?: boolean;

    @IsOptional()
    @IsEnum(NotificationType)
    type?: NotificationType;

    @IsOptional()
    @IsString()
    keyword?: string;
}