import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
	AppointmentStatus,
	AppointmentType,
} from "@/database/entities/appointment.entity";
import {
	IsDateString,
	IsEnum,
	IsNumber,
	IsOptional,
	IsString,
	IsUUID,
} from "class-validator";

export class CreateAppointmentDto {
	@ApiProperty({ example: "2024-01-15" })
	@IsDateString()
	appointmentDate: string;

	@ApiProperty({ example: "09:00 AM" })
	@IsString()
	appointmentTime: string;

	@ApiProperty({ enum: AppointmentType })
	@IsEnum(AppointmentType)
	type: AppointmentType;

	@ApiProperty({ example: "Dental Cleaning" })
	@IsString()
	serviceName: string;

	@ApiPropertyOptional({ example: "Dr. Smith" })
	@IsOptional()
	@IsString()
	doctorName?: string;

	@ApiPropertyOptional({ example: "Patient experiencing tooth pain" })
	@IsOptional()
	@IsString()
	notes?: string;

	@ApiPropertyOptional({ example: "Sharp pain in upper right molar" })
	@IsOptional()
	@IsString()
	symptoms?: string;
}

export class UpdateAppointmentDto {
	@ApiPropertyOptional({ example: "2024-01-15" })
	@IsOptional()
	@IsDateString()
	appointmentDate?: string;

	@ApiPropertyOptional({ example: "09:00 AM" })
	@IsOptional()
	@IsString()
	appointmentTime?: string;

	@ApiPropertyOptional({ enum: AppointmentType })
	@IsOptional()
	@IsEnum(AppointmentType)
	type?: AppointmentType;

	@ApiPropertyOptional({ example: "Dental Cleaning" })
	@IsOptional()
	@IsString()
	serviceName?: string;

	@ApiPropertyOptional({ enum: AppointmentStatus })
	@IsOptional()
	@IsEnum(AppointmentStatus)
	status?: AppointmentStatus;

	@ApiPropertyOptional({ example: "Dr. Smith" })
	@IsOptional()
	@IsString()
	doctorName?: string;

	@ApiPropertyOptional({ example: "Patient experiencing tooth pain" })
	@IsOptional()
	@IsString()
	notes?: string;

	@ApiPropertyOptional({ example: "Sharp pain in upper right molar" })
	@IsOptional()
	@IsString()
	symptoms?: string;

	@ApiPropertyOptional({ example: "Cavity in upper right molar" })
	@IsOptional()
	@IsString()
	diagnosis?: string;

	@ApiPropertyOptional({ example: "Filling procedure recommended" })
	@IsOptional()
	@IsString()
	treatment?: string;

	@ApiPropertyOptional({ example: "Amoxicillin 500mg twice daily" })
	@IsOptional()
	@IsString()
	prescription?: string;

	@ApiPropertyOptional({ example: "2024-02-15" })
	@IsOptional()
	@IsDateString()
	followUpDate?: string;

	@ApiPropertyOptional({ example: 150.0 })
	@IsOptional()
	@IsNumber()
	cost?: number;
}

export class AppointmentQueryDto {
	@ApiPropertyOptional({ example: "2024-01-01" })
	@IsOptional()
	@IsDateString()
	startDate?: string;

	@ApiPropertyOptional({ example: "2024-12-31" })
	@IsOptional()
	@IsDateString()
	endDate?: string;

	@ApiPropertyOptional({ enum: AppointmentStatus })
	@IsOptional()
	@IsEnum(AppointmentStatus)
	status?: AppointmentStatus;

	@ApiPropertyOptional({ example: "patient-uuid" })
	@IsOptional()
	@IsUUID()
	patientId?: string;

	@ApiPropertyOptional({ example: "Dr. Smith" })
	@IsOptional()
	@IsString()
	doctorName?: string;
}
