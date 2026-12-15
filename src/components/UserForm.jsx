import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

function UserForm({addUser}){
    const [name, setName] =useState("");
    const [email, setEmail] = useState("");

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

        <Button type="submit" text="Add User" />

        
    </form>
);
}

export default UserForm;

