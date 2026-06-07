import {createSlice} from '@reduxjs/toolkit'
const initialState={
    tasklist:[],
    selectedTask:{}
}

const taskslice=createSlice({
    name:'taskslice',
    initialState,
    reducers:{
        addtoTask:(state,action)=>{
            const id=Math.random()*100
            let task={...action.payload,id}
            state.tasklist.push(task)
        },
        removetaskfromList:(state,action)=>{
            state.tasklist=state.tasklist.filter((task)=>task.id != action.payload.id)
        },
        updatetaskinList:(state,action)=>{
            state.tasklist=state.tasklist.map((task)=>task.id===action.payload.id?action.payload:task)
        },
        setselectedTask:(state,action)=>{
            state.selectedTask=action.payload
        }
    }
})

export const {addtoTask,removetaskfromList,updatetaskinList,setselectedTask}=taskslice.actions
export default taskslice.reducer