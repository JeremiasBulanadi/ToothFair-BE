import {
	Entity,
	Index,
	ManyToOne,
	PrimaryKey,
	Property,
} from "@mikro-orm/core";

import { User } from "./user.entity";
import { v4 } from "uuid";

export enum AppointmentStatus {
	PENDING = "pending",
	CONFIRMED = "confirmed",
	CANCELLED = "cancelled",
	COMPLETED = "completed",
	NO_SHOW = "no_show",
}

export enum AppointmentType {
	CONSULTATION = "consultation",
	CLEANING = "cleaning",
	FILLING = "filling",
	EXTRACTION = "extraction",
	ROOT_CANAL = "root_canal",
	COSMETIC = "cosmetic",
	EMERGENCY = "emergency",
	FOLLOW_UP = "follow_up",
}

@Entity({ tableName: "appointments" })
@Index({ properties: ["appointmentDate", "appointmentTime"] })
@Index({ properties: ["status"] })
@Index({ properties: ["patient"] })
export class Appointment {
	@PrimaryKey()
	id: string = v4();

	@ManyToOne(() => User)
	patient: User;

	@Property({ nullable: true })
	doctorName?: string;

	@Property()
	serviceName: string;

	@Property({ type: "date" })
	appointmentDate: Date;

	@Property()
	appointmentTime: string;

	@Property()
	status: AppointmentStatus = AppointmentStatus.PENDING;

	@Property()
	type: AppointmentType;

	@Property({ nullable: true })
	notes?: string;

	@Property({ nullable: true })
	symptoms?: string;

	@Property({ nullable: true })
	diagnosis?: string;

	@Property({ nullable: true })
	treatment?: string;

	@Property({ nullable: true })
	prescription?: string;

	@Property({ nullable: true })
	followUpDate?: Date;

	@Property({ nullable: true })
	cost?: number;

	@Property({ nullable: true })
	insuranceInfo?: string;

	@Property()
	createdAt: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updatedAt: Date = new Date();

	@Property({ nullable: true })
	cancelledAt?: Date;

	@Property({ nullable: true })
	cancelledBy?: string;

	@Property({ nullable: true })
	cancellationReason?: string;
}
