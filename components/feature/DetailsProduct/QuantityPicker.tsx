
'use client'

import { Input } from '@/components/ui/input'
import { Minus, Plus } from 'lucide-react'
import React, { useState } from 'react'

const QuantityPicker = () => {
  const [quantity, setQuantity] = useState(1)

  const decrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1))
  }

  const increase = () => {
    setQuantity((prev) => prev + 1)
  }

  return (
    <div className="flex gap-4 lg:gap-6 items-center py-4">
      <div className="text-base font-semibold">
        Số lượng:
      </div>

      <div className="relative w-36">
        <Input
          type="number"
          min={1}
          value={quantity}
          onChange={(e) =>
            setQuantity(Math.max(1, Number(e.target.value)))
          }
          className="h-12 w-full text-center font-semibold rounded-full"
        />

        <button
          type="button"
          onClick={decrease}
          disabled={quantity <= 1}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black disabled:opacity-30"
        >
          <Minus className="size-4" />
        </button>

        <button
          type="button"
          onClick={increase}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
        >
          <Plus className="size-4" />
        </button>
      </div>
    </div>
  )
}

export default QuantityPicker
