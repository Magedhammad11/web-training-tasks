// import Buton from "./Buton";

import "./Boton.css"
function Boton({name , children }){
    

    return(
        <div>
            { name == null || name === "" ? (<div></div>):
                (<button name="Boton"  >
                {name}
                {children}
                </button>
            )}

           
        </div>
        
            
            
        
    );
}
export default Boton;