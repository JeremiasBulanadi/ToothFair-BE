import * as compression from "compression";

import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

import { AppModule } from "./app.module";
import { MikroORM } from "@mikro-orm/core";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	// Initialize database schema
	try {
		const orm = app.get(MikroORM);
		const generator = orm.getSchemaGenerator();
		await generator.createSchema();
		console.log("✅ Database schema created successfully");
	} catch (error) {
		console.log("⚠️ Database schema creation failed:", error.message);
		console.log("This might be due to existing tables or enum issues");
	}

	// CORS configuration
	app.enableCors({
		origin: process.env.CORS_ORIGIN || "http://localhost:5173",
		credentials: true,
		methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
		allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
	});

	// Compression middleware
	app.use(compression());

	// Global prefix
	app.setGlobalPrefix(process.env.API_PREFIX || "api/v1");

	// Validation pipe
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: false, // Temporarily disable to debug
			transform: true,
			transformOptions: {
				enableImplicitConversion: true,
			},
		})
	);

	// Swagger documentation
	const config = new DocumentBuilder()
		.setTitle("ToothFair Dental Clinic API")
		.setDescription("Backend API for ToothFair Dental Clinic management system")
		.setVersion("1.0")
		.addBearerAuth()
		.addTag("auth", "Authentication endpoints")
		.addTag("appointments", "Appointment management")
		.addTag("users", "User management")
		.addTag("services", "Dental services")
		.build();

	const document = SwaggerModule.createDocument(app, config);
	SwaggerModule.setup("api/docs", app, document);

	const port = process.env.PORT || 3000;
	await app.listen(port);

	console.log(`🚀 Application is running on: http://localhost:${port}`);
	console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
