import Container from '@/components/layouts/client/Container'
import React from 'react'

const categories = [
    {
        id: 1,
        name: 'Tất cả',

    },
    {
        id: 2,
        name: 'Áo',
        
    },
    {
        id: 3,
        name: 'Quần',
        
    },
    {
        id: 4,
        name: 'Váy & Đầm',
        
    },
    {
        id: 5,
        name: 'Giày & Phụ kiện',
        
    }
]
const CategoryFilterTabs = () => {
  return (
    <section>
        <Container>
            <div className="text-lg">Tất cả danh mục</div>
            <div className="flex gap-1">
                <div className="text-sm">15 danh mục</div>
                <div className="text-sm">hơn 1200 sản phẩm</div>
            </div>
            <div className="flex gap-2">
                {categories.map((item) => (
                    <div key={item.id} className="text-sm px-3 leading-6 border border-gray-300 rounded-2xl min-w-10 text-center">{item.name}</div>
                ))}
            </div>
        </Container>
    </section>
  )
}

export default CategoryFilterTabs