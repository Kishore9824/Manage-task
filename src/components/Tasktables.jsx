import React, { useState } from 'react'
import Update from './Update'
import {useSelector} from 'react-redux'
import{setselectedTask} from '../slices/taskslice'
import{useDispatch} from 'react-redux'
import{removetaskfromList} from '../slices/taskslice'


function Tasktables() {
    const[show,setshow]=useState(false)
    const {tasklist}=useSelector((state)=>state.tasks)
    const dispatch =useDispatch()
    const updatetask=(task)=>{
        dispatch(setselectedTask(task))
        setshow(true)

    }
    const del=(task)=>{
        dispatch(removetaskfromList(task))

    }
    
  return (
    <div>
       <table className="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Task</th>
      <th scope="col">Task Description</th>
      <th scope="col">action</th>
    </tr>
  </thead>
  <tbody>
    {tasklist && tasklist.map((task,i)=>
    (
        <tr key={task.id}>
      <th scope="row">{i+1}</th>
      <td>{task.task}</td>
      <td>{task.desc}</td>
      <td><button className='mx-3' onClick={()=>updatetask(task)}><i className="bi bi-pencil-square  bg-primary"></i></button>
      <button><i className="bi bi-trash-fill bg-danger"onClick={()=>del(task)}></i></button></td>
    </tr>
    ))}
    
  </tbody>
</table>
{show && <Update show={setshow}/>}

    </div>
  )
}

export default Tasktables