import "./ForgotPasswordSection.css";

function ForgotPasswordSection(){
    return(
        <section className="forgot-password-section-container">
            <form>
                <label>Username or Email</label>
                <input type="text"></input>
                <button type="submit">Reset Password</button>

            </form>
        </section>
    )
}

export default ForgotPasswordSection;