import React, { Component, Fragment } from "react";
class Courselist extends Component {
    state ={
        isEdit : false
    }


  //delete course items
    
  renderCourse = () => {
    return(
      <li className="form1">

          <span className="det">{this.props.details.name}</span>
          <button className="Edit" onClick={() => {this.toggleState()} }>Edit course</button>
          <button className="delete" onClick={() => {this.props.deleteCourse(this.props.index)}}> Delete</button>
        </li>
    )    
  }

  //toggelstate
  toggleState = () => {
    let{isEdit} = this.state;
    this.setState({
        isEdit : !isEdit
    })
  }

  updateCourseItem = (e) => {
    e.preventDefault ();
      this.props.editCourse(this.props.index , this.input.value);
      this.toggleState();
  }
  



  //render edit form
  renderUpdateForm = () => {
    return(
        <form onSubmit={this.updateCourseItem} >
            <input type="text" ref={(v) => {this.input = v}} defaultValue={this.props.details.name}/>
            <button>Update course</button>
        </form>    
        
    )

  }

  render() {
    let {isEdit} = this.state;
    return (
      <Fragment>
        { isEdit ? this.renderUpdateForm() : this.renderCourse()}
      </Fragment>
    );
  }
}
export default Courselist;
