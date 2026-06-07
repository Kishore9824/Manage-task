import React,{useEffect, useState} from 'react'

import{useSelector} from 'react-redux'
import{updatetaskinList} from '../slices/taskslice'
import {useDispatch} from 'react-redux'


function Update(props) {
     const[task,settask]=useState('')
        const[desc,setdesc]=useState('')
        const[id,setid]=useState(0)
     const{selectedTask}=useSelector((state)=>state.tasks)
     const dispatch=useDispatch()
     const update=()=>{
        props.show(false)
        dispatch(updatetaskinList({id,task,desc}))
     }
        
        useEffect(()=>{
            if(Object.keys(selectedTask)!==0){
                settask(selectedTask.task)
                setdesc(selectedTask.desc)
                setid(selectedTask.id)
            }
        },[selectedTask])
  return (
    <div className='container'>
        <div className="mb-3">
    <label  className="form-label">Edit Task</label>
    <input type="text" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
    value={task} onChange={(e)=>settask(e.target.value)}/>
    
  </div>
  <div className="mb-3">
    <label  className="form-label"> Edit Task description</label>
    <input type="text" className="form-control" id="exampleInputPassword1"
    value={desc} onChange={(e)=>setdesc(e.target.value)} />
  </div>
  <div className='text-end'>
    <button className='btn btn-primary' onClick={update}>update</button>
  </div>
  
    </div>
  )
}

export default Update