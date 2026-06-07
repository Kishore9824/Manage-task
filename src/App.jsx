import React from 'react'
import Navbar from './components/Navbar'
import AddTask from './components/AddTask'
import Tasktables from './components/Tasktables'

function App() {
  return (
    <div>
      <Navbar/>
      <div className="container mt-5 me-4">
        <div className="row">
          <div className="col-7">
            <AddTask/>

          </div>
        </div>
      
      </div>
      <Tasktables/>
    </div>
  )
}

export default App