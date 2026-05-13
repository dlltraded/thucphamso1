import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ClipboardCheck, Leaf, ShieldCheck, Truck } from "lucide-react";
import { categories, industries, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { makeMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/section-heading";

export const metadata = makeMetadata({
  title: "Thực Phẩm Số 1 | Nhà cung cấp thực phẩm cho bếp ăn tập thể, suất ăn công nghiệp",
  description:
    "Cung cấp rau củ quả, thịt cá, hàng đông lạnh, gia vị và thực phẩm chay cho bếp ăn tập thể, suất ăn công nghiệp, trường học, bệnh viện tại Đồng Nai.",
  path: "/",
});

const stats = [
  { value: "5+", label: "Nhóm hàng chính" },
  { value: "6", label: "Nhóm khách B2B" },
  { value: "30K+", label: "Đơn hàng tham chiếu" },
  { value: "4700+", label: "Mã sản phẩm" },
];

const promises = [
  { icon: ShieldCheck, title: "An toàn", text: "Kiểm soát nguồn hàng, quy cách và lịch giao." },
  { icon: Truck, title: "Ổn định", text: "Phù hợp bếp ăn cần vận hành lặp lại mỗi ngày." },
  { icon: ClipboardCheck, title: "Minh bạch", text: "Danh mục hàng rõ, dễ lập menu và dự trù chi phí." },
];

export default function HomePage() {
  return (
    <main>
      <section className="hero-home">
        <Image
          src="/images/catalog-cover.png"
          alt="Catalog Thuc Pham So 1"
          fill
          priority
          className="hero-home__image"
          sizes="100vw"
        />
        <div className="hero-home__shade" />
        <div className="container-shell hero-home__content">
          <div className="hero-home__copy">
            <div className="eyebrow eyebrow-on-dark">Thucphamso1.vn</div>
            <h1 className="hero-title">Thực Phẩm Số 1</h1>
            <p className="hero-lead">
              Nhà cung cấp thực phẩm cho bếp ăn tập thể, suất ăn công nghiệp, trường học, bệnh viện,
              nhà hàng và khách sạn tại Đồng Nai.
            </p>
            <div className="hero-actions">
              <Link href="/bao-gia" className="btn-primary btn-on-dark">
                Nhận báo giá <ArrowRight size={18} />
              </Link>
              <a href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`} className="btn-secondary btn-on-dark-secondary">
                Gọi {siteConfig.phone}
              </a>
            </div>
          </div>
          <div className="metric-strip" aria-label="Thong tin nang luc">
            {stats.map((item) => (
              <div key={item.label} className="metric-strip__item">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="trust-band">
        <div className="container-shell trust-band__inner">
          {promises.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="trust-item">
                <Icon size={22} />
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container-shell section-pad">
        <div className="section-split">
          <SectionHeading
            eyebrow="Danh mục cung ứng"
            title="Hàng hóa cho bếp vận hành mỗi ngày"
            description="Nhóm sản phẩm được sắp lại theo cách khách hàng B2B tìm kiếm: dễ báo giá, dễ lập menu, dễ quản lý nguồn cung."
          />
          <Link href="/san-pham" className="text-link">
            Xem tất cả sản phẩm <ArrowRight size={16} />
          </Link>
        </div>
        <div className="category-grid">
          {categories.map((item, index) => (
            <Link key={item.slug} href={`/danh-muc/${item.slug}`} className="category-card">
              <span className="category-card__index">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tag-row">
                {(item.highlights ?? []).slice(0, 3).map((highlight) => (
                  <span key={highlight}>{highlight}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="showcase-band">
        <div className="container-shell showcase-grid">
          <div>
            <div className="eyebrow">Theo ngành hàng</div>
            <h2>Nguồn hàng ổn định giúp bếp yên tâm vận hành mỗi ngày.</h2>
            <p>
              Khách mua số lượng lớn không chỉ cần giá. Họ cần nhà cung cấp hiểu bếp ăn, hiểu lịch giao,
              hiểu an toàn thực phẩm và có thể đồng hành theo tháng.
            </p>
            <div className="industry-list">
              {industries.map((item) => (
                <Link key={item.slug} href={`/nganh-hang/${item.slug}`} className="industry-row">
                  <span>{item.title}</span>
                  <ArrowRight size={16} />
                </Link>
              ))}
            </div>
          </div>
          <div className="showcase-image">
            <Image
              src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1400&q=80"
              alt="Bếp công nghiệp đang chuẩn bị nguyên liệu"
              fill
              sizes="(max-width: 768px) 100vw, 48vw"
            />
          </div>
        </div>
      </section>

      <section className="container-shell section-pad">
        <SectionHeading
          eyebrow="Dịch vụ cộng thêm"
          title="Dịch vụ hỗ trợ trước khi chốt danh mục mua hàng"
          description="Tư vấn menu, setup bếp và lịch cung cấp định kỳ giúp khách chuẩn bị nhu cầu rõ hơn trước khi nhận báo giá."
        />
        <div className="service-grid">
          {services.map((item) => (
            <Link key={item.slug} href={`/dich-vu/${item.slug}`} className="service-card">
              <BadgeCheck size={20} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container-shell cta-band__inner">
          <Leaf size={30} />
          <div>
            <h2>Cần báo giá cho bếp ăn, nhà hàng hoặc suất ăn công nghiệp?</h2>
            <p>Email {siteConfig.email} hoặc gửi form với nhu cầu, số lượng dự kiến và khu vực giao.</p>
          </div>
          <Link href="/bao-gia" className="btn-primary cta-band__button">
            Gửi yêu cầu <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
