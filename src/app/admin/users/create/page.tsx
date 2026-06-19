import Link from "next/link";
import { ChevronLeft, UserPlus } from "lucide-react";
import { UserService } from "@/services/user.service";
import UserForm from "../../_components/user-form";

export const metadata = { title: "Tạo người dùng" };
export const dynamic = "force-dynamic";

export default async function CreateUserPage() {
  const roles = await UserService.listRoles();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/users"
          className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1 mb-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Quay lại danh sách
        </Link>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <UserPlus className="h-6 w-6" />
          Tạo người dùng mới
        </h1>
      </div>
      <div className="card p-6">
        <UserForm mode="create" roles={roles} />
      </div>
    </div>
  );
}