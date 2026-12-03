import { useState } from "react";
function InpAlert() {

    const [named, setName] = useState ("Hammad");
    
        function btnClicked() {
            if (named === "Maged") {
                setName("Hammad");
            } else {
                setName("Maged");
            }
        }

    const [myInputValue, setMyInputValue] = useState("");
  function HandelAlert(event) {
    setMyInputValue(event.target.value);
  }
  return (
    <div>
      <label>index</label>
      <input
      value={myInputValue}
        onChange={HandelAlert}
      />

      <div>
         <button name="Click" onClick={btnClicked}> 
            <div>
            <h1>{named}</h1>
            </div>
            </button>
      </div>
    </div>
  );
}
export default InpAlert;
