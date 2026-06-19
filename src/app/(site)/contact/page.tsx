import { Mail, Phone, MapPin } from "lucide-react";
import { SettingService } from "@/services/setting.service";

export const metadata = {
  title: "Liên hệ",
  description: "Liên hệ với chúng tôi",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const s = await SettingService.getMany([
    "contact_email",
    "contact_phone",
    "contact_address",
    "contact_map_url",
  ]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Liên hệ</h1>
      <p className="text-muted-foreground mb-8">
        Nếu bạn có câu hỏi hoặc đóng góp, hãy liên hệ với chúng tôi.
      </p>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="card p-4 text-center">
          <Mail className="h-6 w-6 mx-auto text-primary mb-2" />
          <div className="text-sm text-muted-foreground">Email</div>
          <div className="font-medium">
            {s.contact_email ? (
              <a href={`mailto:${s.contact_email}`} className="hover:text-primary">
                {s.contact_email}
              </a>
            ) : (
              "—"
            )}
          </div>
        </div>
        <div className="card p-4 text-center">
          <Phone className="h-6 w-6 mx-auto text-primary mb-2" />
          <div className="text-sm text-muted-foreground">Điện thoại</div>
          <div className="font-medium">{s.contact_phone || "—"}</div>
        </div>
        <div className="card p-4 text-center">
          <MapPin className="h-6 w-6 mx-auto text-primary mb-2" />
          <div className="text-sm text-muted-foreground">Địa chỉ</div>
          <div className="font-medium">{s.contact_address || "—"}</div>
        </div>
      </div>

      {s.contact_map_url && (
        <div className="card overflow-hidden mb-8">
          <iframe
            src={s.contact_map_url}
            className="w-full h-64 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bản đồ"
          />
        </div>
      )}

      <form className="card p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Họ tên</label>
            <input
              type="text"
              placeholder="Nguyễn Văn A"
              className="input"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              className="input"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Tiêu đề</label>
          <input type="text" placeholder="Tiêu đề..." className="input" required />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Nội dung</label>
          <textarea
            rows={5}
            placeholder="Nội dung tin nhắn..."
            className="input"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-full">
          Gửi tin nhắn
        </button>
      </form>
    </div>
  );
}