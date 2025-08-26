import { Appointment } from "@/database/entities/appointment.entity";
import { AppointmentsController } from "./appointments.controller";
import { AppointmentsService } from "./appointments.service";
import { MikroOrmModule } from "@mikro-orm/nestjs";
import { Module } from "@nestjs/common";
import { User } from "@/database/entities/user.entity";

@Module({
	imports: [MikroOrmModule.forFeature([Appointment, User])],
	controllers: [AppointmentsController],
	providers: [AppointmentsService],
	exports: [AppointmentsService],
})
export class AppointmentsModule {}
