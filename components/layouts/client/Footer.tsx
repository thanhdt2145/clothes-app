// components/layouts/client/Footer.tsx
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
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
];

const payments = ["VNPay", "COD", "Thẻ"];

export default function Footer() {
  return (
    <footer className="mt-16 bg-black pt-14 text-on-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          {/* Thương hiệu */}
          <div className="col-span-full lg:col-span-1">
            <div className="text-3xl text-white font-bold uppercase">
              LUMI<span className="text-brand">.</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-footer-muted">
              Phong cách sống, giao tận nhà.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-footer-muted">
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-brand" /> [Số điện thoại]
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-brand" /> [Email hỗ trợ]
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" /> [Địa chỉ cửa hàng]
              </li>
            </ul>
          </div>

          {/* Các cột liên kết */}
          <div className="col-span-full grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-4">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="mb-4 text-sm font-semibold text-white">{col.title}</h3>
                <ul className="space-y-3 text-sm text-footer-muted">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-block transition-all hover:translate-x-1 hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h3 className="mb-4 text-sm font-semibold text-white">Thanh toán</h3>
              <div className="flex flex-wrap gap-2">
                {payments.map((p) => (
                  <span
                    key={p}
                    className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-footer-muted"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Thanh dưới */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-footer-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 LUMI. Bảo lưu mọi quyền.</p>
          <div className="flex gap-5">
            <Link href="/dieu-khoan" className="hover:text-white">Điều khoản</Link>
            <Link href="/bao-mat" className="hover:text-white">Chính sách bảo mật</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}