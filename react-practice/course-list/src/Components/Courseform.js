import React from "react"

const Courseform = (props) => {

    //no add no courses items
    

    return(
       <form className="ff" onSubmit={props.addCourse }  >
        <input className="qw" type="text" value={props.current} onChange={props.updateCourse}/>
        <button className="wq" type="submit">Add Course</button>
       </form>
    )
}
export default Courseform;