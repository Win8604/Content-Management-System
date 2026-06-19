import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { exec } from "child_process";

dotenv.config();

const DB_HOST =
  process.env.DB_HOST || "localhost";

const DB_PORT =
  process.env.DB_PORT || "3306";

const DB_NAME =
  process.env.DB_NAME || "cms_db";

const DB_USER =
  process.env.DB_USER || "root";

const DB_PASSWORD =
  process.env.DB_PASSWORD || "";

function restoreDatabase(
  backupFile: string
): Promise<void> {
  return new Promise(
    (resolve, reject) => {
      const command =
        `mysql ` +
        `-h ${DB_HOST} ` +
        `-P ${DB_PORT} ` +
        `-u ${DB_USER} ` +
        `-p${DB_PASSWORD} ` +
        `${DB_NAME} < ${backupFile}`;

      console.log(
        "Starting database restore..."
      );

      exec(command, (error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    }
  );
}

async function main(): Promise<void> {
  try {
    const backupPath =
      process.argv[2];

    if (!backupPath) {
      console.error(
        "Please provide backup file path."
      );

      console.error(
        "Example:"
      );

      console.error(
        "npm run restore:db backups/cms_db_20260701_010000.sql"
      );

      process.exit(1);
    }

    const filePath =
      path.resolve(backupPath);

    if (!fs.existsSync(filePath)) {
      console.error(
        `Backup file not found: ${filePath}`
      );

      process.exit(1);
    }

    console.log(
      `Using backup file: ${filePath}`
    );

    await restoreDatabase(filePath);

    console.log(
      "Database restored successfully."
    );
  } catch (error) {
    console.error(
      "Restore failed:",
      error
    );

    process.exit(1);
  }
}

main();