
import {Link} from "react-router-dom";

function UserList({users=[], onEdit,onDelete}){
    console.log("UsersList:",users);
  console.log("isARRAYList", Array.isArray(users));
  console.log("userList rendered");
  
    return(
        <div className="user-list">
            <h2>User List ({users.length})</h2>
            {users.length=== 0?(<p>No users found</p>):
            (users.map((user)=>( 
                <div className = "user-card" key={user.id}>
                    <Link to ={`/user/${user.id}`} className="user-card-link">

                    <h3>{user.name}</h3>
                    <p>{user.email}</p>

                    </Link>
                    

                    <button className="edit-btn" onClick={() => {
                        const newName = prompt("Enter newname", user.name);
                        const newEmail = prompt("Enter Email", user.email);
                        if(newName !== null && newEmail !== null){
                     onEdit({...user,name: newName,email: newEmail})};}}>Edit</button>

                    <button className="delete-btn" onClick ={() => onDelete(user.id)}>Delete</button>
                

            </div>
        )))}
        </div>
        
    );
};
export default UserList;