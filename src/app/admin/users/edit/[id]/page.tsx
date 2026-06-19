import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, UserCog } from "lucide-react";
import { UserService } from "@/services/user.service";
import UserForm from "../../../_components/user-form";

export const metadata = { title: "Sửa người dùng" };
export const dynamic = "force-dynamic";

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [user, roles] = await Promise.all([
    UserService.getById(id),
    UserService.listRoles(),
  ]);

  if (!user) notFound();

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
          <UserCog className="h-6 w-6" />
          Sửa người dùng
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{user.email}</p>
      </div>
      <div className="card p-6">
        <UserForm
          mode="edit"
          roles={roles}
          initial={{
            id: user.id,
            name: user.name,
            email: user.email,
            status: user.status,
            roleIds: user.roleIds,
          }}
        />
      </div>
    </div>
  );
}