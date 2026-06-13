// With the help of CONTEXT API manam props drillling problem ni resolve cheyyochu...
import { createContext, useContext, useState,useEffect } from "react";


export const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    const [token,setToken] = useState(localStorage.getItem("token"));
    const [user,setUser] = useState("");
    const [services,setServices] =useState([])

    const storeTokenInLS = (serverToken) =>{
        localStorage.setItem('token',serverToken);
        setToken(serverToken); 
    }
    /**
     NOTES ABOUT SETTOKEN:
        :By storing the token, the user does not have to re-enter their login credentials every time they navigate to a new page, open a new tab, or restart their browser, thus creating a seamless user experience.

        : It is a core part of session management, allowing the application to keep track of the user's authenticated status and grant access to protected resources or APIs.

         Calling setToken with a null or empty value is a common way to log a user out, effectively removing their access credentials from storage and ending their session.
     */

    let isLoggedIn =!!token

    // console.log("isloggedin",isLoggedIn);
    useEffect(() => {
    console.log("isLoggedIn:", isLoggedIn);
        }, [isLoggedIn]);


    //tackling logout functionality
    const logoutUser = () =>{
            setToken("")
        return localStorage.removeItem("token")
        
    }


    //JWT AUTHENTICATION - TO get currently loggedIn userData
    const userAuthentication = async () =>{
        try {
            const response = await fetch("http://localhost:5000/user",{
                method:"GET",
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });

            if(response.ok){
                const data = await response.json()
                // console.log(data.userData);
                setUser(data.userData);
                
            }

        } catch (error) {
            console.log("error fetching user data");
            
        }
    }

    // to Fetch the services data from the database.
    const getServices = async () => {
        try {
          const response = await fetch("http://localhost:5000/service",{
            method:"GET",
          }) ;

          if(response.ok){
              const data = await response.json()
              console.log(data.msg);
              setServices(data.msg);
              
          }
        } catch (error) {
            console.log(`services fetching error: ${error}`);   
        }

    }

     useEffect(()=>{
        getServices();
        userAuthentication();
     },[]); //ikkada [] leakapothe infinite loop loki vellipotundhi,    


    //value lo vunna prathi element manam yea page lo vunna access cheyyouchu so it reduces props drilling.
    return <AuthContext.Provider value={{isLoggedIn,storeTokenInLS,logoutUser,user,services}}>
        {children}
    </AuthContext.Provider>
}

export const useAuth = ( ) =>{

    const authContextValue = useContext(AuthContext);

    if(!authContextValue){
        throw new Error("useAuth used outside of the provider")
    }
    return authContextValue;
}
