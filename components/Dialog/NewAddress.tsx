'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

const provinces = [
  { value: 'can-tho', label: 'Cần Thơ' },
  { value: 'ho-chi-minh', label: 'TP. Hồ Chí Minh' },
  { value: 'ha-noi', label: 'Hà Nội' },
]

const wards: Record<string, { value: string; label: string }[]> = {
  'can-tho': [
    { value: 'ninh-kieu', label: 'Ninh Kiều' },
    { value: 'cai-rang', label: 'Cái Răng' },
    { value: 'binh-thuy', label: 'Bình Thủy' },
  ],
  'ho-chi-minh': [
    { value: 'ben-thanh', label: 'Bến Thành' },
    { value: 'tan-dinh', label: 'Tân Định' },
  ],
  'ha-noi': [
    { value: 'hoan-kiem', label: 'Hoàn Kiếm' },
    { value: 'ba-dinh', label: 'Ba Đình' },
  ],
}

type NewAddressProps = {
  // Gọi hàm đóng dialog của DialogGlobal sau khi lưu thành công
  onClose?: () => void
}

const NewAddress = ({ onClose }: NewAddressProps) => {
  const [province, setProvince] = useState('')
  const [ward, setWard] = useState('')

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const data = {
      fullName: formData.get('fullName'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      province,
      ward,
      address: formData.get('address'),
    }

    console.log(data)
    onClose?.()
  }

  return (
    <DialogContent className="px-0 sm:max-w-150">
      <DialogHeader className="px-4 pr-12">
        <DialogTitle>Thông tin giao hàng</DialogTitle>
        <DialogDescription>
          Cập nhật thông tin người nhận và địa chỉ giao hàng của bạn.
        </DialogDescription>
      </DialogHeader>

      <Separator />

      {/* Chỉ phần form này cuộn */}
      <form
        id="address-form"
        onSubmit={handleSubmit}
        className="grid max-h-[45dvh] grid-cols-1 gap-4 overflow-y-auto px-4 sm:grid-cols-2"
      >
        <div className="grid gap-2">
          <label htmlFor="fullName" className="text-sm font-medium">
            Họ và tên
          </label>
          <Input
            id="fullName"
            name="fullName"
            placeholder="Nhập họ và tên"
            defaultValue="Nguyễn Văn A"
            required
            className="h-10"
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Số điện thoại
          </label>
          <Input
            id="phone"
            name="phone"
            placeholder="Nhập số điện thoại"
            defaultValue="0901234567"
            required
            className="h-10"
          />
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Nhập email"
            defaultValue="example@gmail.com"
            className="h-10"
          />
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium">Tỉnh / Thành phố</label>
          <Select
            value={province}
            onValueChange={(value) => {
              setProvince(value ?? '')
              setWard('')
            }}
          >
            <SelectTrigger className="h-10! w-full">
              <SelectValue placeholder="Chọn tỉnh / thành phố" />
            </SelectTrigger>
            <SelectContent>
              {provinces.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium">Xã / Phường</label>
          <Select
            value={ward}
            onValueChange={(value) => setWard(value ?? '')}
            disabled={!province}
          >
            <SelectTrigger className="h-10! w-full">
              <SelectValue placeholder="Chọn xã / phường" />
            </SelectTrigger>
            <SelectContent>
              {wards[province]?.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2 sm:col-span-2">
          <label htmlFor="address" className="text-sm font-medium">
            Địa chỉ cụ thể
          </label>
          <Input
            id="address"
            name="address"
            placeholder="Số nhà, tên đường..."
            required
            className="h-10"
          />
        </div>
      </form>

      <Separator />

      <DialogFooter className="m-0 flex-row justify-end gap-2 border-0 bg-white px-4 pb-0">
        <DialogClose
          render={
            <Button type="button" variant="outline" className="h-10">
              Hủy
            </Button>
          }
        />
        <Button type="submit" form="address-form" className="h-10">
          Lưu thông tin
        </Button>
      </DialogFooter>
    </DialogContent>
  )
}

export default NewAddress
