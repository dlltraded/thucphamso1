import { makeMetadata } from "@/lib/seo";
import { LeadForm } from "@/components/lead-form";
import { PageShell } from "@/components/page-shell";

export const metadata = makeMetadata({
  title: "Báo giá",
  description: "Gửi yêu cầu báo giá cho nhóm hàng, số lượng dự kiến, khu vực giao và tần suất nhận hàng.",
  path: "/bao-gia",
});

export default function QuotePage() {
  return (
    <PageShell
      eyebrow="Báo giá"
      title="Nhận báo giá nhanh"
      description="Điền nhóm hàng cần mua, số lượng dự kiến, địa điểm giao và lịch nhận hàng để đội ngũ chuẩn bị phương án phù hợp."
    >
      <LeadForm mode="quote" />
    </PageShell>
  );
}
