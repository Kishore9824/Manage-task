import React, { useState } from 'react'
import{addtoTask} from '../slices/taskslice'
import {useDispatch} from 'react-redux'


function AddTask() {
    const dispatch =useDispatch()
    const[task,settask]=useState('')
    const[desc,setdesc]=useState('')

    const addTask=(e)=>{
        e.preventDefault()
        console.log({task,desc});
        dispatch(addtoTask({task,desc}))
        settask('')
        setdesc('')
        
    }
  return (
    
        <form>
  <div className="mb-3">
    <label  className="form-label">Task</label>
    <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
    value={task} onChange={(e)=>settask(e.target.value)}/>
    
  </div>
  <div className="mb-3">
    <label  className="form-label">Task description</label>
    <input type="text" className="form-control" id="exampleInputPassword1"
    value={desc} onChange={(e)=>setdesc(e.target.value)}/>
  </div>
  <div className='text-end'>
  <button type="submit" className="btn btn-primary " onClick={addTask}>ADD</button>
  </div>

</form>
   
  )
}

export default AddTask