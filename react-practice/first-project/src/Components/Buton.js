

import Boton from "./Boton";

function Buton(){
   

    return (
        <div className="stylboto">
            <Boton name="New">
              <div>
                <span>$$$$</span>
              </div>
            </Boton>

            <Boton name="Much reading">
              <div>
                <h2>click</h2>
                <span>@</span>
              </div>
            </Boton>
            <Boton name="perfect magazin">
              <div>
                <img
                  style={{ width: "100px" }}
                  src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGhvdG9ncmFwaHl8ZW58MHx8MHx8fDA%3D"
                  alt="Photography example"
                />
              </div>
            </Boton>


             <Boton name="">
              <div>
                <h2>click</h2>
                <span>@</span>
              </div>
            </Boton>
            
             
          </div>
    )
}
export default Buton;