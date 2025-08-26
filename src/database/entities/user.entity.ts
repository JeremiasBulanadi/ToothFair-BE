import * as bcrypt from "bcryptjs";

import {
	BeforeCreate,
	Collection,
	Entity,
	Index,
	OneToMany,
	PrimaryKey,
	Property,
	Unique,
} from "@mikro-orm/core";

import { Appointment } from "./appointment.entity";
import { v4 } from "uuid";

export enum UserRole {
	ADMIN = "admin",
	DOCTOR = "doctor",
	STAFF = "staff",
	PATIENT = "patient",
}

@Entity({ tableName: "users" })
@Index({ properties: ["email"] })
@Index({ properties: ["phone"] })
export class User {
	@PrimaryKey()
	id: string = v4();

	@Property()
	@Unique()
	email: string;

	@Property()
	firstName: string;

	@Property()
	lastName: string;

	@Property({ nullable: true })
	phone?: string;

	@Property({ hidden: true })
	password: string;

	@Property()
	role: UserRole = UserRole.PATIENT;

	@Property({ nullable: true })
	dateOfBirth?: Date;

	@Property({ nullable: true })
	address?: string;

	@Property()
	createdAt: Date = new Date();

	@Property({ onUpdate: () => new Date() })
	updatedAt: Date = new Date();

	@OneToMany(() => Appointment, (appointment) => appointment.patient)
	appointments = new Collection<Appointment>(this);

	@BeforeCreate()
	async hashPassword() {
		if (this.password) {
			this.password = await bcrypt.hash(this.password, 12);
		}
	}

	async validatePassword(password: string): Promise<boolean> {
		return bcrypt.compare(password, this.password);
	}

	get fullName(): string {
		return `${this.firstName} ${this.lastName}`;
	}
}
