import {
	Controller,
	Get,
	Put,
	Body,
	UseGuards,
	HttpCode,
	HttpStatus,
} from "@nestjs/common";
import {
	ApiTags,
	ApiOperation,
	ApiResponse,
	ApiBearerAuth,
} from "@nestjs/swagger";
import { JwtAuthGuard } from "@/modules/auth/guards/jwt-auth.guard";
import { CurrentUser } from "@/modules/auth/decorators/current-user.decorator";
import { User } from "@/database/entities/user.entity";
import { UsersService } from "./users.service";
import {
	UpdateProfileDto,
	ChangePasswordDto,
	UserProfileDto,
} from "./dto/user.dto";

@ApiTags("users")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("user")
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Get("profile")
	@ApiOperation({ summary: "Get current user profile" })
	@ApiResponse({
		status: 200,
		description: "User profile retrieved successfully",
		type: UserProfileDto,
	})
	async getProfile(@CurrentUser() user: User): Promise<UserProfileDto> {
		return this.usersService.getProfile(user.id);
	}

	@Put("profile")
	@ApiOperation({ summary: "Update current user profile" })
	@ApiResponse({
		status: 200,
		description: "Profile updated successfully",
		type: UserProfileDto,
	})
	async updateProfile(
		@CurrentUser() user: User,
		@Body() updateProfileDto: UpdateProfileDto
	): Promise<UserProfileDto> {
		return this.usersService.updateProfile(user.id, updateProfileDto);
	}

	@Put("password")
	@HttpCode(HttpStatus.OK)
	@ApiOperation({ summary: "Change current user password" })
	@ApiResponse({
		status: 200,
		description: "Password changed successfully",
	})
	@ApiResponse({
		status: 400,
		description: "Current password is incorrect",
	})
	async changePassword(
		@CurrentUser() user: User,
		@Body() changePasswordDto: ChangePasswordDto
	): Promise<{ message: string }> {
		return this.usersService.changePassword(user.id, changePasswordDto);
	}

	@Get("appointments")
	@ApiOperation({ summary: "Get current user appointments" })
	@ApiResponse({
		status: 200,
		description: "User appointments retrieved successfully",
	})
	async getMyAppointments(@CurrentUser() user: User) {
		return this.usersService.getUserAppointments(user.id);
	}
}
