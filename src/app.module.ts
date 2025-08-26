import { AppointmentsModule } from "./modules/appointments/appointments.module";
import { AuthModule } from "./modules/auth/auth.module";
import { CommonModule } from "./common/common.module";
import { ConfigModule } from "@nestjs/config";
import { HealthModule } from "./health/health.module";
import { JwtModule } from "@nestjs/jwt";
import { MikroOrmModule } from "@mikro-orm/nestjs";
import { Module } from "@nestjs/common";
import { PassportModule } from "@nestjs/passport";
import { UsersModule } from "./modules/users/users.module";
import config from "../mikro-orm.config";

@Module({
	imports: [
		// Configuration
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: ".env",
		}),

		// Database
		MikroOrmModule.forRoot(config),

		// Authentication
		PassportModule.register({ defaultStrategy: "jwt" }),
		JwtModule.register({
			secret: process.env.JWT_SECRET || "fallback-secret",
			signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
		}),

		// Feature modules
		AuthModule,
		UsersModule,
		AppointmentsModule,
		CommonModule,
		HealthModule,
	],
})
export class AppModule {}
