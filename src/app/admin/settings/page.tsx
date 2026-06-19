import { Settings as SettingsIcon } from "lucide-react";
import { SettingService } from "@/services/setting.service";
import SettingsForm from "./settings-form";

export const metadata = { title: "Cài đặt" };
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await SettingService.getAll();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <SettingsIcon className="h-6 w-6" />
          Cài đặt hệ thống
        </h1>
        <p className="text-muted-foreground text-sm">
          Quản lý thông tin website, SEO, mạng xã hội và cấu hình nâng cao
        </p>
      </div>

      <SettingsForm initialSettings={settings} />
    </div>
  );
}