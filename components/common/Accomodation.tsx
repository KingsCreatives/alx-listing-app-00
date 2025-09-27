import Image from 'next/image';
import React from 'react'

interface AccomodationProps{
    image: string;
    name: string
    clx?: string
}

const Accomodation = ({image, name, clx}: AccomodationProps) => {
  return (
    <div className={`${clx} w-full md:flex justify-center flex-col items-center `}>
      <Image alt={name} src={image} width={30} height={30} className='mb-2.5' />
      <p className='font-light wrap-normal'>{name}</p>
    </div>
  )
}

export default Accomodation