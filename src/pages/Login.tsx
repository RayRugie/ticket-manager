 import { Link } from "react-router-dom";
import AuthForm from "../components/AuthForm"; 
 import "../styles/auth.scss";
import Footer from "../components/Footer";
 
 export default function Login() { 
    return ( 
        <div className="auth-page">
            <header>      
                <Link to="/" className="back-link">Back</Link>
            </header>

            
             <AuthForm mode="login" /> 

             <Footer />
        </div> 
    ); 
}