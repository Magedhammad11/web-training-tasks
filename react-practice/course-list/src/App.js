import React, { Component } from "react";
import Courselist from "./Components/Courselist.js";
import Courseform from "./Components/Courseform.js";
class App extends Component {
  state = {
    courses: [
      { name: "HTML" }, 
      { name: "CSS" }, 
      { name: "Jquery" }
    ],
    current : ''
  }

  //UpdateCourse
  updateCourse = (e) =>{
    this.setState({
      current: e.target.value
    })
  }
  //AddCourse
  addCourse = (e) =>{
    e.preventDefault();
    let {current} = this.state;
    let trimmedValue = current.trim();

    if (!trimmedValue) {
      return;
    }

    let courses = this.state.courses;
    courses.push({name: trimmedValue})
    this.setState({
      courses,
      current: ''
    })
  }

  //delete course
  deleteCourse = (index) => {
    let courses = this.state.courses;
    courses.splice(index,1);
    this.setState({
      courses
    })
  }

  //editCourse
  editCourse = (index,value) => {
    let courses = this.state.courses;
    let course = courses[index];
    course['name'] = value;
    this.setState({
      courses
    })

  }

  
  


  render() {
    const { courses } = this.state;
    const courselist = courses.map((course , index) => {
      return <Courselist details={course} key={index} index={index} update={this.handleChange} deleteCourse = {this.deleteCourse} editCourse={this.editCourse}/>;
    });
    return (
      <section className="App">
        <h2 className="headcourse">Add Course</h2>
        <Courseform current= {this.state.current} updateCourse={this.updateCourse} addCourse={this.addCourse}  />
        {courses.length > 0 ? <ul>{courselist}</ul> : <p>No courses items</p>}
      </section>
    );
  }
}

export default App;
