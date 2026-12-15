import { useState,useEffect } from "react";

function Apps({setUsers}){
    // const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");



useEffect(() => {
    const fetchUsers = async () => {
        try{
            const response =await fetch ("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            console.log("API Lis ",data);
            // const response = await axios.get("https://jsonplaceholder.typicode.com/users");
            // console.log("api ", response);

            // setUsers(response.data);
            
            setUsers((previousUsers) => 
                [...data, ...previousUsers.filter((user) => user.source === "manual")]);

        }catch(error){
            setError("Data fetch failed");
        }finally {
            setLoading(false);
        }
    };
    fetchUsers();
},[]);

if (loading){
    return <h1>Loading..</h1>;
}
if(error){
    return <h1>{error}</h1>;
}



return(
    <div className="Apps">
        {/* <h1>user List</h1> */}
        {/* {users.map((user) => (
            <div key={user.id}>
                <h2>{user.name}</h2>
                <h2>{user.email}</h2>
                </div>
                
        ))} */}
    </div>
);
}

export default Apps;

