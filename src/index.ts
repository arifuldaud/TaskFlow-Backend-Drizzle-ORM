import { db } from "./db";

const main = async () => {
  try {
    const result = await db.execute<{ now: Date }>(
      "SELECT NOW()"
    );

    console.log("Database connected successfully!");
    console.log("Current Database Time:", result.rows);
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();