import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import UserContext from "../context/UserContext";

function UserDetails(){
    const {id} =useParams();
    const {users} =useContext(UserContext);
    const selectedUser = users.find((user) => 
        String(user.id) === id && user.source === "manual" );
    const [user,setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const[error, setError] = useState("");

    useEffect(() => {
        if (selectedUser){
            setUser(selectedUser);
            setLoading(false);
            return;
        }
        async function fetchUser(){
            try{
                setLoading(true);
                

                const response = await 
                fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

                const data =await response.json();
                setUser(data);
            
            }catch(error){
                setError(error.message);
            }finally{
                setLoading(false);
            }
        }
        fetchUser();
    },[id, selectedUser]);
        
    if(loading) 
        return 
        <p>Loading user details...</p>;
    if(error) 
        return 
        <p>{error}</p>;
    if(!user)
         return 
         <p>User not found</p>
         
    return(
        <div className="user-card">
            <h1>User Details</h1>
            
            <h3>{user?.name}</h3>
            <p>User ID: {user?.id}</p>
            <p>Email: {user?.email}</p>
            <p>Phone: {user?.phone}</p>
            <p>Company: {user?.company?.name}</p>
            

            
        </div>
    );

}

export default UserDetails;

