import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
	IsString,
	IsEmail,
	IsOptional,
	IsDateString,
	MinLength,
	IsEnum,
} from "class-validator";
import { UserRole } from "@/database/entities/user.entity";

export class UpdateProfileDto {
	@ApiPropertyOptional({ description: "User's first name" })
	@IsOptional()
	@IsString()
	firstName?: string;

	@ApiPropertyOptional({ description: "User's last name" })
	@IsOptional()
	@IsString()
	lastName?: string;

	@ApiPropertyOptional({ description: "User's email address" })
	@IsOptional()
	@IsEmail()
	email?: string;

	@ApiPropertyOptional({ description: "User's phone number" })
	@IsOptional()
	@IsString()
	phone?: string;

	@ApiPropertyOptional({ description: "User's date of birth" })
	@IsOptional()
	@IsDateString()
	dateOfBirth?: string;

	@ApiPropertyOptional({ description: "User's address" })
	@IsOptional()
	@IsString()
	address?: string;
}

export class ChangePasswordDto {
	@ApiProperty({ description: "Current password" })
	@IsString()
	@MinLength(6)
	currentPassword: string;

	@ApiProperty({ description: "New password" })
	@IsString()
	@MinLength(6)
	newPassword: string;
}

export class UserProfileDto {
	@ApiProperty({ description: "User ID" })
	id: string;

	@ApiProperty({ description: "User's email address" })
	email: string;

	@ApiProperty({ description: "User's first name" })
	firstName: string;

	@ApiProperty({ description: "User's last name" })
	lastName: string;

	@ApiPropertyOptional({ description: "User's phone number" })
	phone?: string;

	@ApiProperty({ description: "User's role" })
	@IsEnum(UserRole)
	role: UserRole;

	@ApiPropertyOptional({ description: "User's date of birth" })
	dateOfBirth?: Date;

	@ApiPropertyOptional({ description: "User's address" })
	address?: string;

	@ApiProperty({ description: "Account creation date" })
	createdAt: Date;

	@ApiProperty({ description: "Last update date" })
	updatedAt: Date;

	@ApiProperty({ description: "User's full name" })
	fullName: string;
}
