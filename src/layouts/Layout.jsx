import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

function Layout(){
    return(
        <>
        <Header/>
        <div className ="layout">
            <Sidebar/>
            <main>
                <Outlet/>
            </main>
        </div>
        <Footer/>
        
        </>
    );
}
export default Layout;