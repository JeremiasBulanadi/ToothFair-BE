import { Appointment } from "./src/database/entities/appointment.entity";
import { EntityGenerator } from "@mikro-orm/entity-generator";
import { LoadStrategy } from "@mikro-orm/core";
import { Migrator } from "@mikro-orm/migrations";
import { SeedManager } from "@mikro-orm/seeder";
import { User } from "./src/database/entities/user.entity";
import { defineConfig } from "@mikro-orm/postgresql";

export default defineConfig({
	host: process.env.DB_HOST || "localhost",
	port: parseInt(process.env.DB_PORT || "5432"),
	user: process.env.DB_USER || "postgres",
	password: process.env.DB_PASSWORD || "SQL2599",
	dbName: process.env.DB_NAME || "toothfair",
	entities: [User, Appointment],
	debug: process.env.NODE_ENV === "development",
	loadStrategy: LoadStrategy.JOINED,
	migrations: {
		path: "dist/database/migrations",
		pathTs: "src/database/migrations",
		tableName: "mikro_orm_migrations",
		transactional: true,
		disableForeignKeys: true,
		allOrNothing: true,
		dropTables: true,
		safe: false,
		snapshot: true,
	},
	seeder: {
		path: "dist/database/seeds",
		pathTs: "src/database/seeds",
		defaultSeeder: "DatabaseSeeder",
		glob: "!(*.d).{js,ts}",
		emit: "ts",
		fileName: (className: string) => className,
	},
	extensions: [Migrator, EntityGenerator, SeedManager],
});
