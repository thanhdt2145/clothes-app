
import CarouselProduct from '@/components/CarouselProduct'
import ProductDetails from '@/components/feature/DetailsProduct/ProductDetails'
import TitleSection from '@/components/feature/Home/TitleSection'
import Container from '@/components/layouts/client/Container'
import { getProductBySlug, getProducts } from '@/services/Product'
import { notFound } from 'next/navigation'

interface Props {
  params: Promise<{
    slug: string
  }>
}

const Page = async ({ params }: Props) => {
  const { slug } = await params

  const [product, products] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ])

  if (!product) {
    notFound()
  }

  return (
    <Container className="grid gap-10">
      <ProductDetails
        product={product.product}
        variants={product.variants}
      />

      {/* <CarouselProduct
        products={products ?? []}
        titleSection={
          <TitleSection
            name="Sản phẩm liên quan"
            url=""
          />
        }
      /> */}
    </Container>
  )
}

export default Page
