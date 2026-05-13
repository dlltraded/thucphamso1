import Image from "next/image";
import { ReactNode } from "react";
import { ArrowRight, BadgeCheck, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

const pageVisuals: Record<string, string> = {
  "Giới thiệu": "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=1200&q=80",
  "Sản phẩm": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
  "Danh mục": "https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=1200&q=80",
  "Ngành hàng": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
  "Dịch vụ": "https://images.unsplash.com/photo-1556911261-6bd341186b2f?auto=format&fit=crop&w=1200&q=80",
  "Kiến thức": "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=1200&q=80",
  "Chính sách": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  "Báo giá": "https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?auto=format&fit=crop&w=1200&q=80",
  "Liên hệ": "https://images.unsplash.com/photo-1521791055366-0d553872125f?auto=format&fit=crop&w=1200&q=80",
};

export function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  const visual = pageVisuals[eyebrow] ?? pageVisuals["Sản phẩm"];

  return (
    <main className="page-shell">
      <section className="container-shell page-hero">
        <div className="page-hero__copy">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="page-hero__title">{title}</h1>
          <p className="page-hero__description">{description}</p>
          <div className="page-hero__actions">
            <a href="/bao-gia" className="btn-primary">
              Nhận báo giá <ArrowRight size={18} />
            </a>
            <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="btn-secondary">
              <Phone size={16} />
              {siteConfig.phone}
            </a>
          </div>
          <div className="page-hero__tags" aria-label="Điểm mạnh dịch vụ">
            {["Giao định kỳ", "Nguồn hàng rõ", "Tư vấn menu", "Bếp B2B", "Đồng Nai"].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>

        <aside className="page-hero__visual" aria-label="Minh hoạ dịch vụ">
          <Image
            src={visual}
            alt={`${eyebrow} Thực Phẩm Số 1`}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="page-hero__image"
          />
          <div className="page-hero__shade" />
          <div className="page-hero__visual-copy">
            <div className="page-hero__panel-badge">
              <Truck size={16} />
              Bếp ăn cần nguồn cung ổn định
            </div>
            <div className="page-hero__panel-card">
              <BadgeCheck size={18} />
              <strong>Hàng đúng nhóm, giao đúng nhịp</strong>
              <span>
                Tập trung vào nhu cầu mua số lượng lớn: danh mục rõ, lịch giao dễ thống nhất và phản hồi nhanh khi cần
                báo giá.
              </span>
            </div>
          </div>
        </aside>
      </section>

      <section className="container-shell section-pad">{children}</section>
    </main>
  );
}
