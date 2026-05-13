import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Boxes, ClipboardList, Leaf, Truck } from "lucide-react";
import { categories, products } from "@/lib/content";
import { makeMetadata } from "@/lib/seo";
import { PageShell } from "@/components/page-shell";

export const metadata = makeMetadata({
  title: "Sản phẩm",
  description:
    "Danh mục sản phẩm chính: rau củ quả, thịt cá hải sản, hàng đông lạnh, gia vị và thực phẩm chay cho bếp ăn B2B.",
  path: "/san-pham",
});

const productImages: Record<string, string> = {
  "rau-cu-qua-tuoi-song": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80",
  "thit-ca-hai-san-tuoi-song": "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=1000&q=80",
  "hang-dong-lanh": "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?auto=format&fit=crop&w=1000&q=80",
  "gia-vi-nha-bep": "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?auto=format&fit=crop&w=1000&q=80",
  "thuc-pham-chay": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80",
};

const highlights = [
  {
    icon: ClipboardList,
    title: "Danh mục rõ để báo giá nhanh",
    text: "Chia theo nhóm hàng bếp thường mua, dễ gửi nhu cầu số lượng và quy cách.",
  },
  {
    icon: Truck,
    title: "Phù hợp giao định kỳ",
    text: "Ưu tiên lịch giao theo ngày, theo tuần hoặc theo ca nhận hàng của bếp.",
  },
  {
    icon: BadgeCheck,
    title: "Tư vấn theo menu",
    text: "Có thể gợi ý nhóm hàng thay thế khi mùa vụ, giá hoặc định mức thay đổi.",
  },
];

export default function SanPhamPage() {
  return (
    <PageShell
      eyebrow="Sản phẩm"
      title="Danh mục thực phẩm cho bếp ăn, nhà hàng và suất ăn công nghiệp"
      description="Chọn nhanh nhóm hàng cần báo giá: rau củ quả, thịt cá hải sản, hàng đông lạnh, gia vị nhà bếp và thực phẩm chay. Mỗi nhóm được trình bày theo cách khách mua B2B dễ gửi nhu cầu và chốt lịch giao."
    >
      <section className="product-intro">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="product-intro__item">
              <Icon size={22} />
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          );
        })}
      </section>

      <section className="product-showcase">
        <div className="section-split">
          <div>
            <div className="eyebrow">Nhóm hàng chính</div>
            <h2 className="product-section-title">Các dòng sản phẩm đang phục vụ khách mua số lượng lớn.</h2>
          </div>
          <Link href="/bao-gia" className="text-link">
            Gửi yêu cầu báo giá <ArrowRight size={16} />
          </Link>
        </div>

        <div className="product-grid">
          {products.map((item, index) => (
            <Link key={item.slug} href={`/san-pham/${item.slug}`} className="product-card">
              <div className="product-card__media">
                <Image
                  src={productImages[item.slug] ?? productImages["rau-cu-qua-tuoi-song"]}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="product-card__image"
                />
                <span className="product-card__index">0{index + 1}</span>
              </div>
              <div className="product-card__body">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="product-card__features">
                  {(item.features ?? []).map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>
                <div className="product-card__footer">
                  <span>Xem chi tiết</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="product-category-band">
        <div className="product-category-band__intro">
          <div className="eyebrow">Danh mục nền tảng</div>
          <h2>Đi từ nhóm hàng lớn đến nhu cầu mua cụ thể của từng bếp.</h2>
          <p>
            Nếu khách chưa có danh sách SKU cố định, có thể bắt đầu từ danh mục nền tảng rồi bổ sung số lượng, lịch giao
            và quy cách đóng gói.
          </p>
        </div>

        <div className="product-category-list">
          {categories.map((item) => (
            <Link key={item.slug} href={`/danh-muc/${item.slug}`} className="product-category-link">
              <span>
                <Leaf size={16} />
                {item.title}
              </span>
              <ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </section>

      <section className="product-cta">
        <div>
          <Boxes size={26} />
          <h2>Cần báo giá theo danh mục riêng của bếp?</h2>
          <p>Gửi nhóm hàng, số lượng dự kiến, khu vực giao và tần suất nhận hàng để đội ngũ chuẩn bị phương án phù hợp.</p>
        </div>
        <Link href="/bao-gia" className="btn-primary btn-on-dark">
          Nhận báo giá <ArrowRight size={18} />
        </Link>
      </section>
    </PageShell>
  );
}
