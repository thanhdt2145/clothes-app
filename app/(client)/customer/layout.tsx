import Aside from '@/components/feature/Customer/Aside'
import Container from '@/components/layouts/client/Container'
import React from 'react'

const CustomerLayout = ({children}:{children: React.ReactNode}) => {
  return (
    <div>
      <Container>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-75 shrink-0 bg-green-300 md:min-h-screen">
            <Aside />
          </div>
          <div className="min-w-0 flex-1">
          {children}
          </div>
        </div>
      </Container>
    </div>
  )
}

export default CustomerLayout