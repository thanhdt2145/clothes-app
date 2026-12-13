"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import React from 'react'

const NavCustomer = () => {

    const pathname = usePathname();
    
    const navCustomer = [
        {
            id: 1,
            name: 'Thông tin tài khoản',
            href: '/customer',
        },
        {
            id: 2,
            name: 'Địa chỉ của tôi',
            href: '/customer/address',
        },
        {
            id: 3,
            name: 'Đơn hàng của tôi',
            href: '/customer/orders',
        },
        {
            id: 4,
            name: 'Sản phẩm yêu thích',
            href: '/customer/wishlist',
        },
    ]

    const isActive = navCustomer.find((nav) => nav.href === pathname)
    return (
        
        <div className="p-3">
            <div className="flex flex-row gap-x-4 md:gap-2 pb-3 md:pb-0 overflow-x-auto whitespace-nowrap md:flex-col md:overflow-visible">
                {navCustomer.map((item) => (
                    <Link href={item.href} key={item.id} className={`bg-white leading-7 px-2 rounded-lg md:rounded-md text-sm ${isActive?.href === item.href ? "font-semibold" : ""} `}>
                        {item.name}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default NavCustomer