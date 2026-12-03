import { useState } from "react";
function MyForm() {
  const [formInput, setFormInput] = useState({ Name: "", Email: "",Age:"" });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        console.log(formInput);
      }}
    >
      <label>Name:</label>
      <input
        value={formInput.Name}
        onChange={(event) => {
          setFormInput({...formInput, Name:event.target.value});
        }}
      />
      <hr />
      <label>Email:</label>
      <input
        value={formInput.Email}
        onChange={(event) => {
          setFormInput({...formInput, Email:event.target.value});
        }}
      />
      <hr />
       <label>Age:</label> 
       <input
            value={formInput.Age}
            onChange={(event) => {
                setFormInput({...formInput,Age:event.target.value});
            }}       
       />

      <hr />
      <button>submit</button>
    </form>
  );
}
export default MyForm;
