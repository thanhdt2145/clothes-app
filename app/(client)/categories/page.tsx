import CategoryFilterTabs from '@/components/feature/Category/CategoryFilterTabs'
import CategoryList from '@/components/feature/Category/CategoryList'
import React from 'react'

const page = () => {
  return (
    <div>
        <CategoryFilterTabs />
        <CategoryList />   
    </div>
  )
}

export default page