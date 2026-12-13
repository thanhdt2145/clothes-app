'use client'
import React from 'react'
import Container from './Container'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { Heart, Menu, Search, ShoppingCart, User2 } from 'lucide-react'
import MainCart from '@/components/feature/Cart/MainCart'
import { useHoverStore } from '@/stores/hover'
import CartMobile from '@/components/feature/Cart/CartMobile'

const Header = () => {

  const setHoveredId = useHoverStore((s) => s.setHoveredId);
  const nav = [
    {
      id: 1,
      name: 'Bộ sưu tập',
      href: '/',
    },
    {
      id: 2,
      name: 'Nam',
      href: '/',
    },
    {
      id: 3,
      name: 'Nữ',
      href: '/',
    },
    {
      id: 4,
      name: 'Dành cho trẻ em',
      href: '/',
    },
    {
      id: 5,
      name: 'Khuyến mãi',
      href: '/',
    },
  ]
  return (
    <div className="bg-surface py-2 relative">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-2 lg:flex-nowrap">
        <div className="flex h-10 w-10 items-center justify-center rounded-full md:hidden" onMouseEnter={() => setHoveredId("cart-mobile")}>
          <Menu className="size-8 text-black" />
        </div>
        <Link href={'/'}>
          <div className="order-1 shrink-0 text-3xl font-bold uppercase lg:text-4xl text-ink">
            LUMI<span className="text-brand">.</span>
          </div></Link>

        <div className="order-2 hidden flex-1 justify-around lg:flex">
          {nav.map((item) => (
            <Link key={item.id} href={item.href} className="text-sm text-ink">{item.name}</Link>
          ))}
        </div>

        <div className="order-2 flex items-center gap-2 lg:order-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
            <Heart className="size-4 lg:size-5 text-white" />
          </div>
          <div onMouseEnter={() => setHoveredId("cart")} onMouseLeave={() => setHoveredId('cart')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black">
            <ShoppingCart className="size-4 lg:size-5 text-white" />
          </div>
          <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-black lg:flex">
            <User2 className="size-4 lg:size-5 text-white" />
          </div>
        </div>

        <div className="relative order-3 basis-full lg:flex-1 lg:basis-0">
          <Input className="rounded-2xl bg-surface h-10 pl-8 text-sm border-2 border-gray-200" type="text" placeholder="Nhập tên sản phẩm..." />
          <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
        </div>


        <MainCart />
        <CartMobile />
      </Container>

    </div>
  )
}

export default Header