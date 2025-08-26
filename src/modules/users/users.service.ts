import * as bcrypt from "bcryptjs";

import {
	Appointment,
	AppointmentStatus,
} from "@/database/entities/appointment.entity";
import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import {
	ChangePasswordDto,
	UpdateProfileDto,
	UserProfileDto,
} from "./dto/user.dto";

import { EntityManager } from "@mikro-orm/postgresql";
import { User } from "@/database/entities/user.entity";

@Injectable()
export class UsersService {
	constructor(private readonly em: EntityManager) {}

	async getProfile(userId: string): Promise<UserProfileDto> {
		const user = await this.em.findOne(User, { id: userId });
		if (!user) {
			throw new NotFoundException("User not found");
		}

		return this.mapToUserProfileDto(user);
	}

	async updateProfile(
		userId: string,
		updateProfileDto: UpdateProfileDto
	): Promise<UserProfileDto> {
		const user = await this.em.findOne(User, { id: userId });
		if (!user) {
			throw new NotFoundException("User not found");
		}

		// Check if email is being updated and if it's already taken
		if (updateProfileDto.email && updateProfileDto.email !== user.email) {
			const existingUser = await this.em.findOne(User, {
				email: updateProfileDto.email,
			});
			if (existingUser) {
				throw new BadRequestException("Email already exists");
			}
		}

		// Update user properties
		if (updateProfileDto.firstName) user.firstName = updateProfileDto.firstName;
		if (updateProfileDto.lastName) user.lastName = updateProfileDto.lastName;
		if (updateProfileDto.email) user.email = updateProfileDto.email;
		if (updateProfileDto.phone !== undefined)
			user.phone = updateProfileDto.phone;
		if (updateProfileDto.address !== undefined)
			user.address = updateProfileDto.address;
		if (updateProfileDto.dateOfBirth) {
			user.dateOfBirth = new Date(updateProfileDto.dateOfBirth);
		}

		user.updatedAt = new Date();
		await this.em.flush();

		return this.mapToUserProfileDto(user);
	}

	async changePassword(
		userId: string,
		changePasswordDto: ChangePasswordDto
	): Promise<{ message: string }> {
		const user = await this.em.findOne(User, { id: userId });
		if (!user) {
			throw new NotFoundException("User not found");
		}

		// Verify current password
		const isCurrentPasswordValid = await user.validatePassword(
			changePasswordDto.currentPassword
		);
		if (!isCurrentPasswordValid) {
			throw new BadRequestException("Current password is incorrect");
		}

		// Hash and update new password
		user.password = await bcrypt.hash(changePasswordDto.newPassword, 12);
		user.updatedAt = new Date();
		await this.em.flush();

		return { message: "Password changed successfully" };
	}

	async getUserAppointments(userId: string) {
		try {
			const user = await this.em.findOne(User, { id: userId });
			if (!user) {
				throw new NotFoundException("User not found");
			}

			// Get appointments for the user (excluding cancelled ones)
			const appointments = await this.em.find(
				Appointment,
				{
					patient: user,
					status: { $ne: AppointmentStatus.CANCELLED },
				},
				{
					orderBy: { appointmentDate: "DESC" },
				}
			);

			// Ensure we always return an array, even if empty
			return (appointments || []).map((appointment) => ({
				id: appointment.id,
				appointmentDate: appointment.appointmentDate,
				appointmentTime: appointment.appointmentTime,
				status: appointment.status,
				type: appointment.type,
				serviceName: appointment.serviceName,
				doctorName: appointment.doctorName,
				notes: appointment.notes,
				symptoms: appointment.symptoms,
				diagnosis: appointment.diagnosis,
				treatment: appointment.treatment,
				prescription: appointment.prescription,
				followUpDate: appointment.followUpDate,
				cost: appointment.cost,
				insuranceInfo: appointment.insuranceInfo,
				createdAt: appointment.createdAt,
				updatedAt: appointment.updatedAt,
			}));
		} catch (error) {
			console.error("Error fetching user appointments:", error);
			// Return empty array on error to prevent frontend crashes
			return [];
		}
	}

	private mapToUserProfileDto(user: User): UserProfileDto {
		return {
			id: user.id,
			email: user.email,
			firstName: user.firstName,
			lastName: user.lastName,
			phone: user.phone,
			role: user.role,
			dateOfBirth: user.dateOfBirth,
			address: user.address,
			createdAt: user.createdAt,
			updatedAt: user.updatedAt,
			fullName: user.fullName,
		};
	}
}
