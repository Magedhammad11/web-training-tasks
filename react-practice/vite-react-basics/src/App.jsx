// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
import React, { Component } from "react";
import Items from "./component/Items";
import Child from './child';
// import Child from './child';
class App extends Component {
  Maged() {
    return(
      <div>
        Maged Hammad
      </div>
      
    );
    
  }

  Test = () => {
    console.log("Maged Hammad")
  }
  state = {
    name: "Maged",
    nickname : "Hammad",
    age : "25"

  }

  change = () =>{
    this.setState({
      name: "Reda",
    nickname : "Magdi",
    age : "30"
    })
  }

  handleClick = () => {
        console.log(this.state.name)
  }

  handleMouseMove = () => {
        console.log(this.state.nickname)
  }
  
  state1 = {
    items : [
      {id:1,name:"Maged",age:25},
      {id:2,name:"Reda",age:30},
      {id:3,name:"Magdi",age:35},
      {id:4,name:"ahmed",age:28},
    ]
  }
  state2 = {
    name: ''
  }
  handleChange = (e) => {
    this.setState({
      name: e.target.value
    })
  }

  handleSubmit = (e) => {
    e.preventDefault();
    console.log(this.state.name)
  }

  render() {
    return (
      <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
        {/* <h1>Welcome Maged  👋</h1>
        <h1>{this.Maged()}</h1>
        <h2>My First React App  🚀</h2>
        <h2>My First React App {this.Test()} 🚀</h2>
        <button onClick={this.handleClick}>click</button>
        <button onMouseMove={this.handleMouseMove}>click</button>
        
        <button onClick={this.change}>click</button>
        <p>{this.state.name}</p>
        <p>{this.state.nickname}</p>
        <p>{this.state.age}</p> */}
        <h3>Items List</h3>
        <Items items = {this.state1.items}/>
        <br/>
        <h1>Form part1</h1>
        <form onSubmit={this.handleSubmit}>
          <input type="text" placeholder="Enter your name" onChange={this.handleChange} />
          <button type="submit">Submit</button>
        </form>
        <form onSubmit={this.handleSubmit}>
          <textarea type="text"  onChange={this.handleChange} />
          <input type="submit" value="send" />
        </form>
        <h1>Form part2</h1>
        <form onSubmit={this.handleSubmit}>
          <select onChange={this.handleChange}>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
          <input type="submit" value="send" />
        </form >
        {this.state.name}
      </div>
    );
  } 
}

export default App;
