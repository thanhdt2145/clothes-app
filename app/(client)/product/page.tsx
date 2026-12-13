import CategoryFilter from '@/components/feature/Product/CategoryFilter'
import PriceFilter from '@/components/feature/Product/PriceFilter'
import PrivewFilter from '@/components/feature/Product/PrivewFilter'
import ProductPagination from '@/components/feature/Product/ProductPagination'
import SelectColor from '@/components/feature/Product/SelectColor'
import SelectFilter from '@/components/feature/Product/SelectFilter'
import SelectSize from '@/components/feature/Product/SelectSize'
import Container from '@/components/layouts/client/Container'
import ProductCard from '@/components/ProductCard'
import { Separator } from '@/components/ui/separator'
import { getProducts } from '@/services/Product'
import { connection } from 'next/server'

const Page = async () => {
  await connection();
  const products = await getProducts();
  console.log("product page", products)
  return (
    <Container>
      <div className="flex gap-6 lg:py-4">
        {/* Sidebar */}
        <aside className="mt-2 hidden h-screen w-75 shrink-0 lg:flex flex-col gap-4 border py-2 rounded-lg border-gray-200">
          <PrivewFilter />
          <Separator />
          <CategoryFilter />
          <Separator />
          <SelectSize />
          <Separator />
          <SelectColor />
          <Separator />
          <PriceFilter />

        </aside>

        {/* Product list */}
        <main className="min-w-0 flex flex-col gap-3 flex-1">
          <SelectFilter />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-3">
            {products.map((item) => (
              <ProductCard product={item} key={item.name} />
            ))}
          </div>
          <ProductPagination />
        </main>
      </div>
    </Container>
  )
}

export default Page