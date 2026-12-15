import { useState } from "react";
import Input from "./Input";
import Button from "./Button";

function UserForm({addUser,editUser,updateUsers,cancelEdit}){
    const [name, setName] =useState("");
    const [email, setEmail] = useState("");

    console.log("userForm render");

    function handleSubmit(event){
        event.preventDefault();

        if(name.trim() === "" || email.trim() === "" ){
            alert("please enter all details");
            return;
        }
        if(editUser){
            updateUsers(name,email);

        }else{
            addUser(name,email);
        }
        setName("");
        setEmail("");
    }


function handleEdit(user){
    setName(user.name);
    setEmail(user.email);
}
if(editUser && name === "" && email === ""){
    handleEdit(editUser);

}

function handleCancel(){
    setName("");
    setEmail("");
    cancelEdit();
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

        <Button type="submit" text={editUser ? "Update user" :"Add User"} />

        {editUser && ( <Button type="button" onClick={handleCancel} Cancel />)}
    </form>
);
}

export default UserForm;

