import {useState} from "react";
import { useNavigate } from "react-router-dom";

const URL ="http://localhost:5000/login";

import { useAuth } from "../store/auth";

import { toast} from "react-toastify";



export const Login = ()=> {
  
  const [user,setUser] = useState({
    email:"",
    password:""
  });
  
  const navigate =useNavigate();

  const  {storeTokenInLS } = useAuth(); 

    const handleInput = (e) =>{
        console.log(e);
        
        let name = e.target.name
        let value = e.target.value

        setUser({
            ...user,
            [name]:value,
        })
    };

    const formSubmitHandler = async (e) => {
        e.preventDefault() 
        console.log(user);

        console.log("Sending request...");
        
        const loginRes = await fetch(URL,{
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify(user),
        }
      )

        console.log("Response received:", loginRes); 
          
          toast.success("Test working");//for checking only!

            const data = await loginRes.json();
            console.log(data)  

            if(loginRes.ok){
               storeTokenInLS(data.token);
              // localStorage.setItem("token",data.token)
              toast.success("Login Successful!!")

              //email and password ni empty chesestam in frontend
              setUser({
                email:"",
                password:""
              })
              navigate("/")
              
            } else{
               toast.error(data.extraDetails ? data.extraDetails : data.message)
              console.log("Invalid email or Password");
              
            }    
    }


    return <>
          <section >
        <main>
          <div className="section-registration">
            <div className="container grid grid-two-cols">
              <div className="registration-image reg-img">
                <img
                  src="/images/register.png"
                  alt="a nurse with a cute look"
                  width="400"
                  height="500"
                />
              </div>
              {/* our main registration code  */}
              <div className="registration-form">
                <h1 className="main-heading mb-3">Login form</h1>
                <br />
                <form onSubmit={formSubmitHandler}>
                  <div>
                    <label htmlFor="email">email</label>
                    <input
                      type="text"
                      name="email"
                      id="email"
                      value={user.email}
                      onChange={handleInput}
                      placeholder="email"
                      autoComplete="email"
                    />
                  </div>

                  <div>
                    <label htmlFor="password">password</label>
                    <input
                      type="password"
                      name="password"
                      id="password"
                      value={user.password}
                      onChange={handleInput}
                      placeholder="password"
                      autoComplete="current-password"
                    />
                  </div>
                  <br />
                  <button type="submit" className="btn btn-submit">
                    Login
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </section>
    </>
}