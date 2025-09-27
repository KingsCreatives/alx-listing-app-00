import React from 'react'
import { Input } from '../ui/input'
import Image from 'next/image'

const SearchBar = () => {
  return (
    <div className='hidden md:flex md:justify-between md:gap-2 md:items-center rounded-lg shadow-amber-50 md:border-zinc-900'>
     <Input className='outline-none border-none focus:border-0 md:w-[32rem]'/>
     <Image  src="/search.png" width={30} height={30} alt='search icon'/>
    </div>
  )
}

export default SearchBar