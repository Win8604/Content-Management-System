import fs from "fs";
import path from "path";
import { exec } from "child_process";
import dotenv from "dotenv";

dotenv.config();

const BACKUP_DIR =
  process.env.BACKUP_PATH || "./backups";

const RETENTION_DAYS =
  Number(process.env.BACKUP_RETENTION_DAYS || 90);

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

function createBackupDirectory(): void {
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, {
      recursive: true,
    });
  }
}

function getTimestamp(): string {
  const now = new Date();

  const yyyy = now.getFullYear();

  const mm = String(
    now.getMonth() + 1
  ).padStart(2, "0");

  const dd = String(
    now.getDate()
  ).padStart(2, "0");

  const hh = String(
    now.getHours()
  ).padStart(2, "0");

  const min = String(
    now.getMinutes()
  ).padStart(2, "0");

  const ss = String(
    now.getSeconds()
  ).padStart(2, "0");

  return `${yyyy}${mm}${dd}_${hh}${min}${ss}`;
}

function deleteOldBackups(): void {
  const files = fs.readdirSync(BACKUP_DIR);

  const now = Date.now();

  files.forEach((file) => {
    const filePath = path.join(
      BACKUP_DIR,
      file
    );

    const stat = fs.statSync(filePath);

    const ageDays =
      (now - stat.mtimeMs) /
      (1000 * 60 * 60 * 24);

    if (ageDays > RETENTION_DAYS) {
      fs.unlinkSync(filePath);

      console.log(
        `Deleted old backup: ${file}`
      );
    }
  });
}

function backupDatabase(): Promise<void> {
  return new Promise(
    (resolve, reject) => {
      const timestamp = getTimestamp();

      const backupFile =
        path.join(
          BACKUP_DIR,
          `${DB_NAME}_${timestamp}.sql`
        );

      const command =
        `mysqldump ` +
        `-h ${DB_HOST} ` +
        `-P ${DB_PORT} ` +
        `-u ${DB_USER} ` +
        `-p${DB_PASSWORD} ` +
        `${DB_NAME} > ${backupFile}`;

      console.log(
        "Starting database backup..."
      );

      exec(command, (error) => {
        if (error) {
          reject(error);
          return;
        }

        console.log(
          `Backup created: ${backupFile}`
        );

        resolve();
      });
    }
  );
}

async function main(): Promise<void> {
  try {
    createBackupDirectory();

    await backupDatabase();

    deleteOldBackups();

    console.log(
      "Database backup completed successfully."
    );
  } catch (error) {
    console.error(
      "Backup failed:",
      error
    );

    process.exit(1);
  }
}

main();