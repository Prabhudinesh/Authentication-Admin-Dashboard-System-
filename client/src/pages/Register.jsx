
import { useState } from "react"

//ikkada manam page refresh kakunda navigate cheyyadaniki we use useNavigate
import {useNavigate} from "react-router-dom"
 
const URL ='http://localhost:5000/register';

import { useAuth } from "../store/auth";
import { toast } from "react-toastify";

export const Register = ()=> {

    {/* ikkada useState lo manam oka object nea ichesam..so that input data aneadhi store chestundhi.. a object lo vunna usernam ...ect ki. */}

    const [user,setUser] = useState({
        username:"",
        email:"",
        phone:"",
        password:""
    });

    const navigate = useNavigate();

    const {storeTokenInLS} =useAuth() 

    //Handling the input values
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
        
        try {
            const response = await fetch(URL,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(user),

            }  )
             const data = await response.json();
             console.log(data)

             //manaki reg details submit chesaka inka data alane vundipotundhi..for removing that.below code use chestam
             if(response.ok){
                storeTokenInLS(data.token)
                 localStorage.setItem("token",data.token)
                setUser({username:"", email:"",phone:"",password:""})
                toast.success("Registration Successful!")
                navigate("/");

             }else{
                toast.error(data.extraDetails ? data.extraDetails : data.message)
             }
             

        } catch (error) {
            console.log("registration at connecting frontend and backend..",error);
            
        }

        // This lines for connecting frontend with backend
        
    }

    return <>
        <section>
            <main>
                <div className="section-registration">
                     <div className="container grid grid-two-cols">
                        <div className="registration-image reg-img">
                            <img src="/images/register.png"
                            alt="a nurse with a cute look"
                            width="400"
                             height="500"
                             />

                             /*Now we are gonna work for registration form */

                             <div className="registration-form">
                                <h1 className="main-heading mb-3">Registration Form</h1>

                                <br />

                                <form onSubmit={formSubmitHandler}>
                                    <div>
                                        <label htmlFor="username">username</label>
                                        <input type="text" 
                                            name="username"
                                            placeholder="username"
                                            id="username"
                                            required
                                            autoComplete="off"
                                            value={user.username}
                                            onChange={handleInput}
                                          />
                                    </div>

                                    <div>
                                        <label htmlFor="email">email</label>
                                        <input type="text" 
                                            name="email"
                                            placeholder="Enter your email"
                                            id="email"
                                            required
                                            autoComplete="off"
                                            value={user.email}
                                            onChange={handleInput}
                                          />
                                    </div>

                                    <div>
                                        <label htmlFor="phone">phone</label>
                                        <input type="text" 
                                            name="phone"
                                            placeholder="enter your phone number"
                                            id="phone"
                                            required
                                            autoComplete="off"
                                            value={user.phone}
                                            onChange={handleInput}
                                          />
                                    </div>

                                     <div>
                                        <label htmlFor="password">password</label>
                                        <input type="password" 
                                            name="password"
                                            placeholder="enter password"
                                            id="password"
                                            required
                                            autoComplete="off"
                                            value={user.password}
                                            onChange={handleInput}
                                          />
                                    </div>

                                    <br />

                                    <button type="submit" className="btn btn-submit">Register Now</button>

                                </form>
                             </div>
                        </div>
                     </div>
                </div>
            </main>
        </section>
    </>
}