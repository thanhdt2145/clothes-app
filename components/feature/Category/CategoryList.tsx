import Container from '@/components/layouts/client/Container'
import React from 'react'
import TitleSection from '../Home/TitleSection'
import CategoryItem from './CategoryItem'

const CategoryList = () => {
  return (
    <CategoryItem
    title={<TitleSection name='Áo' url='//'/>}
     />
  )
}

export default CategoryList