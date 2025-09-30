import React from 'react'
import PropertyCard from './PropertyCard'
import { PROPERTYLISTINGSAMPLE } from '@/constants'

const RenderCard = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 my-6 p-6'>
      {PROPERTYLISTINGSAMPLE.map(property => {
        return <PropertyCard key={property.name} name={property.name} rating={property.rating} price={property.price} image={property.image} clx='col-span-1'/>
      })}
    </div>
  )
}

export default RenderCard