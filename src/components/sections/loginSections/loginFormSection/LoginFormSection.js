import "./LoginFormSection.css";
import { Link } from "react-router-dom";
function LoginFormSection(){
    return(
        <section className="login-form-section-container">
            <form>
                <h2>Hi, Welcome back!</h2>
                <div className="login-info">
                    <b>Student Login</b>
                    <p>Username: David</p>
                    <p>Password: Bg9pObj^79WR</p>
                    <b>Instructor Login</b>
                    <p>Username: Kenneth</p>
                    <p>Password: Agbj^79Wgdkd</p>
                </div>
                <input type="text" placeholder="Username or Email Address"/>
                <input type="password" placeholder="Password"/>
                <Link to="/ForgotPassword">Forgot Password?</Link>
                <button type="submit">Sign In</button>
            </form>
        </section>
    )
}

export default LoginFormSection;