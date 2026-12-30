import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

function UserForm({addUser}){
    const [name, setName] =useState("");
    const [email, setEmail] = useState("");

    const isFormInvaild = !name.trim() || !email.trim() || !email.includes("@");

    console.log("userForm render");

    function handleSubmit(event){
        event.preventDefault();

        if(name.trim() === "" || email.trim() === "" ){
            alert("please enter all details");
            return;
        }

        addUser(name,email);
        setName("");
        setEmail("");
    }

 const cars = ["Renaul" ,"Abc","maruti","houda"]

return(
    <form className="user-form" onSubmit={handleSubmit}>
        {/* <input 
        type="text"
        placeholder="enter name" className ="form-input"
        value={name}
        onChange={(event)=> setName(event.target.value)}
        /> */}
        <Input 
        type="text"
        name="username"
        placeholder="Enter name"
        
        value={name}
        onChange={(event) => setName(event.target.value)}
        />
        <Input 
        type="email"
        name="email"
        placeholder="Enter email"
        
        value={email}
        onChange={(event)=> setEmail(event.target.value)}
        />

        {/* <Button type="submit" disabled = {!name.trim()} text="Add User" /> */}
        {/* <button type="submit" disabled = {!name.trim() || !email.trim()  }  style={{backgroundColor: !name.trim() || !email.trim() ?"grey" :"Blue"}} >Add Users</button> */}

         <button type = "submit" disabled ={isFormInvaild} className="add-user">Add User</button>
    </form>
);
}

export default UserForm;

