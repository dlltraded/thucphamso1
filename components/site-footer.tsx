import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-shell site-footer__inner">
        <div className="site-footer__brand">
          <h3>{siteConfig.name}</h3>
          <p>
            Nhà cung cấp thực phẩm cho bếp ăn tập thể, suất ăn công nghiệp, trường học, bệnh viện, nhà hàng tại Đồng Nai.
          </p>
        </div>

        <div>
          <h4>Liên kết nhanh</h4>
          <ul className="site-footer__links">
            <li><Link href="/san-pham">Sản phẩm</Link></li>
            <li><Link href="/nganh-hang/bep-an-tap-the">Ngành hàng</Link></li>
            <li><Link href="/kien-thuc">Kiến thức</Link></li>
            <li><Link href="/bao-gia">Báo giá</Link></li>
          </ul>
        </div>

        <div>
          <h4>Liên hệ</h4>
          <ul className="site-footer__links">
            <li>Hotline: {siteConfig.phone}</li>
            <li>Email: {siteConfig.email}</li>
            <li>Địa chỉ: {siteConfig.address}</li>
          </ul>
        </div>
      </div>
      <div className="container-shell site-footer__map">
        <div className="site-footer__map-copy">
          <h4>Bản đồ công ty</h4>
          <p>Khách hàng có thể xem vị trí trên Google Maps trước khi liên hệ hoặc lên lịch giao nhận.</p>
        </div>
        <div className="site-footer__map-frame">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.0578086349!2d106.87441187476843!3d10.959005955799993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174dff7e03cba73%3A0x6c4cc550089d1307!2zQ8O0bmcgdHkgVE5ISCBUaOG7sWMgUGjhuqltIFPhu5EgTeG7mXQ!5e0!3m2!1svi!2s!4v1778665798420!5m2!1svi!2s"
            title="Bản đồ Công ty TNHH Thực Phẩm Số Một"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </footer>
  );
}
