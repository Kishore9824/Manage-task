import React from 'react'
import {useSelector} from 'react-redux'

function navabar() {
  const{tasklist}=useSelector((state)=>state.tasks)
  return (
    <div>
      <h1 className='text-center text-primary'>Task Mangement</h1>
      <h3 className='text-center text-primary lead'>` task are ${tasklist.length} is pending`</h3>
    </div>
  )
}

export default navabar