import "./ContactFormSection.css";

function ContactFormSection(){
    return(
        <section className="contact-form-section-container">
            <h2>Send your message.</h2>
            <form action={""} method="post">
                <div>
                    <label>Name</label>
                    <input type="text" id="name" name="name"/>
                </div>

                <div>
                    <label>Your Email</label>
                    <input type="email" id="mail" name="mail"/>
                </div>

                <div>
                    <label>Your Subject</label>
                    <input type="text" id="subject" name="subject"/>
                </div>

                <div>
                    <label>Your Message</label>
                    <textarea/>
                </div>

                <input type="submit" value="Send Message"/>

            </form>

            
        </section>
    )
}

export default ContactFormSection;