import { BrowserRouter, Routes , Route} from "react-router-dom";
import { Home } from "./pages/Home";
import {About} from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Service } from "./pages/Service";

import { Navbar } from "./components/Navbar";
import { PageNtFound } from "./pages/PageNtFound";
import { Footer } from "./components/Footer/Footer";
import { Logout } from "./pages/Logout";

const App = ()=>{
  return(
    <>
    <BrowserRouter>
      <Navbar/>
        <Routes>
            <Route path="/"  element = {<Home/>} />
            <Route path="/About"  element = {<About/>} />
            <Route path="/Contact"  element = {<Contact/>} />
            <Route path="/Service"  element = {<Service/>} />
            <Route path="/Login"  element = {<Login/>} />
            <Route path="/Register"  element = {<Register/>} />
            <Route path="/logout"  element = {<Logout/>} />
            {/* Here paina pages kakuda inka ye pages aina user access cheyyadaniki try cheste below route aneadhi call avutundhi.this is for wildcard\ */}
            <Route path="*" element={<PageNtFound/>}/>
        </Routes>

        <Footer/>

    </BrowserRouter>

    </>
  )
}


export default App;