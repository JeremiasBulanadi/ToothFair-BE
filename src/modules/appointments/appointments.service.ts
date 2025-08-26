import {
	Appointment,
	AppointmentStatus,
} from "@/database/entities/appointment.entity";
import {
	AppointmentQueryDto,
	CreateAppointmentDto,
	UpdateAppointmentDto,
} from "./dto/appointment.dto";
import {
	BadRequestException,
	Injectable,
	NotFoundException,
} from "@nestjs/common";
import {
	PaginatedResponseDto,
	PaginationDto,
} from "@/common/dto/pagination.dto";
import { User, UserRole } from "@/database/entities/user.entity";

import { EntityManager } from "@mikro-orm/core";

@Injectable()
export class AppointmentsService {
	constructor(private readonly em: EntityManager) {}

	async create(
		createAppointmentDto: CreateAppointmentDto,
		patientId: string
	): Promise<Appointment> {
		const patient = await this.em.findOne(User, { id: patientId });
		if (!patient) {
			throw new NotFoundException("Patient not found");
		}

		// Check for conflicting appointments
		const conflictingAppointment = await this.em.findOne(Appointment, {
			appointmentDate: new Date(createAppointmentDto.appointmentDate),
			appointmentTime: createAppointmentDto.appointmentTime,
			doctorName: createAppointmentDto.doctorName || null,
			status: { $in: [AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED] },
		});

		if (conflictingAppointment) {
			throw new BadRequestException("Time slot is already booked");
		}

		const appointment = this.em.create(Appointment, {
			...createAppointmentDto,
			patient,
			appointmentDate: new Date(createAppointmentDto.appointmentDate),
		});

		await this.em.persistAndFlush(appointment);
		return appointment;
	}

	async findAll(
		query: AppointmentQueryDto,
		pagination: PaginationDto,
		user: User
	): Promise<PaginatedResponseDto<Appointment>> {
		const { page = 1, limit = 10 } = pagination;
		const offset = (page - 1) * limit;

		const where: any = {};

		if (query.startDate && query.endDate) {
			where.appointmentDate = {
				$gte: new Date(query.startDate),
				$lte: new Date(query.endDate),
			};
		}

		if (query.status) {
			where.status = query.status;
		}

		// Filter by user role
		if (user.role === UserRole.PATIENT) {
			where.patient = user;
		}

		if (query.patientId && user.role !== UserRole.PATIENT) {
			where.patient = query.patientId;
		}

		if (query.doctorName) {
			where.doctorName = query.doctorName;
		}

		const [appointments, total] = await this.em.findAndCount(
			Appointment,
			where,
			{
				populate: ["patient"],
				orderBy: { appointmentDate: "ASC", appointmentTime: "ASC" },
				limit,
				offset,
			}
		);

		const totalPages = Math.ceil(total / limit);

		return {
			data: appointments,
			meta: {
				page,
				limit,
				total,
				totalPages,
				hasNext: page < totalPages,
				hasPrev: page > 1,
			},
		};
	}

	async findOne(id: string, user: User): Promise<Appointment> {
		const where: any = { id };

		// Filter by user role
		if (user.role === UserRole.PATIENT) {
			where.patient = user;
		}

		const appointment = await this.em.findOne(Appointment, where, {
			populate: ["patient"],
		});

		if (!appointment) {
			throw new NotFoundException("Appointment not found");
		}

		return appointment;
	}

	async update(
		id: string,
		updateAppointmentDto: UpdateAppointmentDto,
		user: User
	): Promise<Appointment> {
		const appointment = await this.findOne(id, user);

		if (updateAppointmentDto.appointmentDate) {
			appointment.appointmentDate = new Date(
				updateAppointmentDto.appointmentDate
			);
		}

		if (updateAppointmentDto.followUpDate) {
			appointment.followUpDate = new Date(updateAppointmentDto.followUpDate);
		}

		// Handle type and serviceName fields explicitly
		if (updateAppointmentDto.type) {
			appointment.type = updateAppointmentDto.type;
		}

		if (updateAppointmentDto.serviceName) {
			appointment.serviceName = updateAppointmentDto.serviceName;
		}

		// Update other fields
		this.em.assign(appointment, updateAppointmentDto);
		await this.em.flush();

		return appointment;
	}

	async cancel(id: string, user: User, reason?: string): Promise<Appointment> {
		const appointment = await this.findOne(id, user);

		if (appointment.status === AppointmentStatus.CANCELLED) {
			throw new BadRequestException("Appointment is already cancelled");
		}

		if (appointment.status === AppointmentStatus.COMPLETED) {
			throw new BadRequestException("Cannot cancel completed appointment");
		}

		appointment.status = AppointmentStatus.CANCELLED;
		appointment.cancelledAt = new Date();
		appointment.cancelledBy = user.id;
		appointment.cancellationReason = reason;

		await this.em.flush();
		return appointment;
	}

	async getAvailableTimeSlots(
		date: string,
		doctorId?: string
	): Promise<string[]> {
		const allTimeSlots = [
			"09:00 AM",
			"10:00 AM",
			"11:00 AM",
			"12:00 PM",
			"02:00 PM",
			"03:00 PM",
			"04:00 PM",
			"05:00 PM",
		];

		const where: any = {
			appointmentDate: new Date(date),
			status: { $in: [AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED] },
		};

		if (doctorId) {
			where.doctor = doctorId;
		}

		const bookedAppointments = await this.em.find(Appointment, where);
		const bookedTimes = bookedAppointments.map((apt) => apt.appointmentTime);

		return allTimeSlots.filter((time) => !bookedTimes.includes(time));
	}
}
