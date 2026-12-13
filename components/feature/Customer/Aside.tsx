import React from 'react'
import Account from './Account'
import { Separator } from '@/components/ui/separator'
import NavCustomer from './NavCustomer'

const Aside = () => {
  return (
    <div className="flex flex-col">
        <Account />
        <Separator />
        <NavCustomer />
    </div>
  )
}

export default Aside