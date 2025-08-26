import {
	Controller,
	Get,
	Post,
	Body,
	Patch,
	Param,
	Delete,
	Query,
	UseGuards,
	Request,
} from "@nestjs/common";
import {
	ApiTags,
	ApiOperation,
	ApiResponse,
	ApiBearerAuth,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "@/modules/auth/guards/jwt-auth.guard";
import { AppointmentsService } from "./appointments.service";
import {
	CreateAppointmentDto,
	UpdateAppointmentDto,
	AppointmentQueryDto,
} from "./dto/appointment.dto";
import { PaginationDto } from "@/common/dto/pagination.dto";

@ApiTags("appointments")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("appointments")
export class AppointmentsController {
	constructor(private readonly appointmentsService: AppointmentsService) {}

	@Post()
	@ApiOperation({ summary: "Create a new appointment" })
	@ApiResponse({ status: 201, description: "Appointment created successfully" })
	async create(
		@Body() createAppointmentDto: CreateAppointmentDto,
		@Request() req
	) {
		return this.appointmentsService.create(createAppointmentDto, req.user.id);
	}

	@Get()
	@ApiOperation({ summary: "Get all appointments with pagination" })
	@ApiResponse({
		status: 200,
		description: "Appointments retrieved successfully",
	})
	async findAll(
		@Query() query: AppointmentQueryDto,
		@Query() pagination: PaginationDto,
		@Request() req
	) {
		return this.appointmentsService.findAll(query, pagination, req.user);
	}

	@Get("available-slots")
	@ApiOperation({ summary: "Get available time slots for a date" })
	@ApiResponse({
		status: 200,
		description: "Available slots retrieved successfully",
	})
	async getAvailableSlots(
		@Query("date") date: string,
		@Query("doctorId") doctorId?: string
	) {
		return this.appointmentsService.getAvailableTimeSlots(date, doctorId);
	}

	@Get(":id")
	@ApiOperation({ summary: "Get appointment by ID" })
	@ApiResponse({
		status: 200,
		description: "Appointment retrieved successfully",
	})
	@ApiResponse({ status: 404, description: "Appointment not found" })
	async findOne(@Param("id") id: string, @Request() req) {
		return this.appointmentsService.findOne(id, req.user);
	}

	@Patch(":id")
	@ApiOperation({ summary: "Update appointment" })
	@ApiResponse({ status: 200, description: "Appointment updated successfully" })
	@ApiResponse({ status: 404, description: "Appointment not found" })
	async update(
		@Param("id") id: string,
		@Body() updateAppointmentDto: UpdateAppointmentDto,
		@Request() req
	) {
		return this.appointmentsService.update(id, updateAppointmentDto, req.user);
	}

	@Delete(":id")
	@ApiOperation({ summary: "Cancel appointment" })
	@ApiResponse({
		status: 200,
		description: "Appointment cancelled successfully",
	})
	@ApiResponse({ status: 404, description: "Appointment not found" })
	async cancel(
		@Param("id") id: string,
		@Request() req,
		@Body("reason") reason?: string
	) {
		return this.appointmentsService.cancel(id, req.user, reason);
	}
}
