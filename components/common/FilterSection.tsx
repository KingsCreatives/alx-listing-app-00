import React from 'react'
import { LISTINGFILTER } from '@/constants'
import Pill from './Pill'

const FilterSection = () => {
  return (
   <div className='flex flex-wrap gap-x-3 py-6'>
     {LISTINGFILTER.map(filterName => {
        return <Pill filter={filterName} key={filterName}/>
     })}
   </div>
  )
}

export default FilterSection