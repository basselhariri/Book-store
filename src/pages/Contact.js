import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Contact(){
    return (
        <div>
            <Navbar/>
        
        <div className="contact">
            <Navbar/>
            <h1>Contact us</h1>

            <form>
                
              <input type="text" placeholder="Your Name" required/>
              <input type="email" placeholder="Your Email" required/>
              <input type="password" placeholder="Password" required/>
              <button type="submit">Submit</button>

            </form>
        </div>
        <Footer/>
        </div>
    )
}
export default Contact;