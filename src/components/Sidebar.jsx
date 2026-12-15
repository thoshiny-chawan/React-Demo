import {NavLink} from "react-router-dom";

function Sidebar()
{
    return(
        <aside className="sidebar">
            <h3>Menu</h3>
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/users">User List</NavLink>
            <NavLink to ="/about">About</NavLink>
            
        </aside>
    );
}
export default Sidebar;