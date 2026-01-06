import React, { useState } from 'react'

const Graduation = () => {

    const [status, setstatus]= useState("Graduated?: ")

    function Student(){
        setstatus(status + "yes")
    }

  return (<div>
        <div className="container">
            <h3>Student's Info.</h3>
            <h5 onClick={Student}>Status: {status}</h5>
        </div>
        
    </div>
  )
}

export default Graduation