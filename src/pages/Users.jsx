import { useContext, useState } from 'react';
import UserList from '../components/UserList';
import UserForm from '../components/UserForm';
import Apps from '../components/APIInt';
import useSearch from '../hooks/userSearch';

import "../App.css";
import UserContext from '../context/UserContext';

function Users(){
  const {users, setUsers} = useContext(UserContext);
  console.log("Users:",users);
  console.log("isARRAY", Array.isArray(users));

  const [selectedUser, setSelectedUser] = useState(null);



  const {searchTerm, setSearchTerm,
     filteredUsers, sortOrder, setSortOrder} = useSearch(users);
  
 

  function addUser(name, email){
    const newUser={ id: Date.now(),
      name: name,
      email: email,
      source :"manual"
    };
    setUsers((previousUsers)=>[...previousUsers, newUser]);
    
    console.log(newUser);
  }
  function deleteUser(id){
    setUsers((previousUsers)=> previousUsers.filter((user)=> user.id !== id));
  }

  function editUser(updatedUser){
    setUsers((previousUsers)=>
      previousUsers.map((user) => user.id === updatedUser.id ? updatedUser: user)
    );
  }

 
  return(
    <div className= "app" >
      <h1>User List</h1>
      {/* <h4>Selected user : {selectedUser?.name || "none"}</h4> */}

      <Apps setUsers = {setUsers} />

      

      <UserForm addUser ={addUser} />
      <div className="search-controls">
      <input type ="text" className= "search-input" placeholder ="seach users..." 
      value={searchTerm} 
      onChange ={(e) => setSearchTerm(e.target.value)} />
      
      <select className="sort-select" 
      value = {sortOrder} 
      onChange = {(e) => setSortOrder(e.target.value)}>
        <option value="Filter">Filter</option>
        <option value ="A-Z">Name A-Z</option>
        <option value = "Z-A">Name Z-A</option>
      </select>
      </div>
  
      <UserList 
      users={filteredUsers}
      onDelete={deleteUser}
      onEdit ={editUser}
      // onSelectUser={setSelectedUser}

      />
      


      

    </div>
  );
  
}


export default Users;
