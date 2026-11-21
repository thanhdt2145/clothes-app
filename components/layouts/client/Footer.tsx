// components/Footer.tsx
import Link from "next/link";
import Container from "./Container";

const columns = [
  {
    title: "Mua sắm",
    links: [
      { label: "Nữ", href: "/nu" },
      { label: "Nam", href: "/nam" },
      { label: "Nhà cửa", href: "/nha-cua" },
    ],
  },
  {
    title: "Hỗ trợ",
    links: [
      { label: "Giao hàng", href: "/giao-hang" },
      { label: "Đổi trả", href: "/doi-tra" },
      { label: "Liên hệ", href: "/lien-he" },
    ],
  },
  {
    title: "Công ty",
    links: [
      { label: "Giới thiệu", href: "/gioi-thieu" },
      { label: "Tuyển dụng", href: "/tuyen-dung" },
    ],
  },
  {
    title: "Thanh toán",
    // Phương thức thanh toán chỉ để hiển thị, không phải liên kết
    items: ["VNPay", "COD", "Thẻ"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-dark px-4 py-12 md:px-10 lg:px-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-3 text-sm font-semibold">{col.title}</h3>
              <ul className="space-y-2.5 text-sm text-footer-muted">
                {col.links?.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="transition-colors hover:text-on-dark"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                {col.items?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-10 text-[13px] text-footer-muted">
          © 2026 LUMI. Bảo lưu mọi quyền.
        </p>
      </Container>
    </footer>
  );
}