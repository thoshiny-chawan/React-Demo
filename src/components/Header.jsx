import {NavLink} from "react-router-dom";

function Header(){
    return(
        <header className="header">
            <h2>User Management</h2>
            <nav className="nav-links">
                <NavLink to ="/">Home</NavLink>
                <NavLink to="/users">Users</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
            </nav>
        </header>
    );
}
export default Header;