import Container from '@/components/layouts/client/Container'
import React from 'react'
import TitleSection from '../Home/TitleSection'

const CategoryItem = ({title}:{title: React.ReactNode}) => {
  return (
    <section>
        <Container>
            {title}
           <div className=""></div>
        </Container>
    </section>
  )
}

export default CategoryItem