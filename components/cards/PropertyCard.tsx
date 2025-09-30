import React from 'react'
import Image from 'next/image'

interface PropertyCardProps {
  name: string
  image: string
  price: number
  rating: number
  clx?: string
}

const PropertyCard = ({ name, image, price, rating ,clx}: PropertyCardProps) => {
  return (
    <article 
    className={`flex flex-col rounded-lg border border-zinc-200 overflow-hidden hover:shadow-lg transition ${clx}`}>
     
      <div className="relative w-full h-48">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

     
      <div className="flex flex-col w-full p-4">
        <p className="font-semibold text-lg mb-2">{name}</p>
        <div className="flex justify-between items-center">
          <p className="font-bold">${price}</p>
          <p className="text-sm">⭐ {rating}</p>
        </div>
      </div>
    </article>
  )
}

export default PropertyCard
