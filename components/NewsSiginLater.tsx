import Container from './layouts/client/Container'
import { Input } from './ui/input'
import { Button } from './ui/button'
import { Search } from 'lucide-react'

const NewsletterSignup = () => {
  return (
    <Container>
      <div className="flex flex-col gap-6 rounded-lg bg-surface px-4 py-6 text-on-brand md:flex-row md:items-center md:justify-between md:px-5 md:py-15 lg:px-20">
        <div className="flex-1">
          <div className="text-lg font-semibold lg:text-xl">Nhận ưu đãi sớm nhất qua Email</div>
          <div className="text-sm">
            Giảm <span className="font-bold underline">10%</span> cho đơn hàng đầu tiên
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center gap-3 md:flex-row md:gap-3">
          <div className="relative w-full">
            <Input
              type="email"
              placeholder="Email của bạn"
              className="w-full rounded-xl bg-surface pl-9 text-sm text-ink placeholder:text-muted-ink h-12"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-ink" size={18} />
          </div>
          <Button className="w-full rounded-xl bg-dark px-6 h-12 text-on-dark hover:bg-dark/90 md:w-fit">
            Đăng ký
          </Button>
        </div>
      </div>
    </Container>
  )
}

export default NewsletterSignup