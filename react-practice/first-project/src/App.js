import Header from "./Components/Header";
import Post from "./Components/Post";
import Buton from "./Components/Buton"
import InpAlert from "./Components/Inpalert"
import MyForm from "./Components/MyForm";


const showCategories = true;

function AppSideMenu() {
  if (showCategories === true) {
    return <Buton />;
  } else {
    return <div></div>;
  }
}

function App() {
  return (
    <div className="App">
      <Header />
      <div className="home">
        <div className="par-cont">
          <div className="cont">
            <Post postName="20">
              <h2>Tarmez Academy</h2>
              <hr />
              <p>Academy fo learning programming</p>
            </Post>
            <Post postName="Helow World">
              <hr />
              <p>helow world in my course</p>
            </Post>
            <Post postName="Post3">
              <hr />
              <p>this in my body post3</p>
            </Post>
            <Post />
          </div>
          <AppSideMenu/>
          <InpAlert/>
        </div>
        
      </div>
      <br/>
      <hr/>
      <MyForm/>
    </div>
  );
}
export default App;
