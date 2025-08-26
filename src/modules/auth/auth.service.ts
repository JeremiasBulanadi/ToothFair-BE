import {
	AuthResponseDto,
	JwtPayload,
	LoginDto,
	RegisterDto,
} from "./dto/auth.dto";
import {
	ConflictException,
	Injectable,
	UnauthorizedException,
} from "@nestjs/common";
import { User, UserRole } from "@/database/entities/user.entity";

import { EntityManager } from "@mikro-orm/core";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
	constructor(
		private readonly em: EntityManager,
		private readonly jwtService: JwtService
	) {}

	async login(loginDto: LoginDto): Promise<AuthResponseDto> {
		const user = await this.em.findOne(User, { email: loginDto.email });

		if (!user || !(await user.validatePassword(loginDto.password))) {
			throw new UnauthorizedException("Invalid credentials");
		}

		const payload: JwtPayload = {
			sub: user.id,
			email: user.email,
			role: user.role,
		};

		const accessToken = this.jwtService.sign(payload);

		return {
			accessToken,
			user: {
				id: user.id,
				email: user.email,
				firstName: user.firstName,
				lastName: user.lastName,
				role: user.role,
			},
		};
	}

	async register(registerDto: RegisterDto): Promise<AuthResponseDto> {
		const existingUser = await this.em.findOne(User, {
			email: registerDto.email,
		});

		if (existingUser) {
			throw new ConflictException("User with this email already exists");
		}

		const user = this.em.create(User, {
			...registerDto,
			role: UserRole.PATIENT,
			dateOfBirth: registerDto.dateOfBirth
				? new Date(registerDto.dateOfBirth)
				: undefined,
		});

		await this.em.persistAndFlush(user);

		const payload: JwtPayload = {
			sub: user.id,
			email: user.email,
			role: user.role,
		};

		const accessToken = this.jwtService.sign(payload);

		return {
			accessToken,
			user: {
				id: user.id,
				email: user.email,
				firstName: user.firstName,
				lastName: user.lastName,
				role: user.role,
			},
		};
	}

	async validateUser(payload: JwtPayload): Promise<User> {
		const user = await this.em.findOne(User, { id: payload.sub });

		if (!user) {
			throw new UnauthorizedException("Invalid token");
		}

		return user;
	}
}
