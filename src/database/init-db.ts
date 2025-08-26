import { MikroORM } from "@mikro-orm/core";
import config from "../../mikro-orm.config";

async function initDatabase() {
	try {
		const orm = await MikroORM.init(config);

		// Create schema (tables) if they don't exist
		const generator = orm.getSchemaGenerator();
		await generator.createSchema();

		console.log("✅ Database schema created successfully");

		await orm.close();
	} catch (error) {
		console.error("❌ Error initializing database:", error);
		process.exit(1);
	}
}

initDatabase();
