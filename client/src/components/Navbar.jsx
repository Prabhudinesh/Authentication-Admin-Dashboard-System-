import { NavLink } from "react-router-dom"
import "./navbar.css";
import { useAuth } from "../store/auth";
export const Navbar = () => {

     const {isLoggedIn} = useAuth();
     

    return (
        <>
        <header>
            <div className="container">
                <div className="logo-brand">
                    <a href="/">Dinesh bhai logo</a>
                </div>
                <nav>
                    <ul>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/About">About</NavLink></li>
                        <li><NavLink to="/Contact">Contact</NavLink></li>
                        <li><NavLink to="/Service">Service</NavLink></li>

                        { isLoggedIn ? 
                                    (<li><NavLink to="/Logout">Logout</NavLink></li> ):
                                    <>
                                    
                                            <li><NavLink to="/Login">Login</NavLink></li>
                                            <li><NavLink to="/Register">Register</NavLink></li>
                                    
                                    </>
                                
                        }
                      
                        
                                            
                                        
                    
                        
                        
                        
                    </ul>
                </nav>
            </div>
        </header>
        </>
    )
}