import React from 'react'
import "./contact.css"
import { MdOutlineEmail } from 'react-icons/md'
import { ImWhatsapp } from 'react-icons/im'
import { useRef } from 'react';
import emailjs from 'emailjs-com'
import { Fade } from 'react-reveal'




const contact = () => {

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_uau3zul', 'template_nhsshjf', form.current, 'QjB9LaTEivy9Pg08F')
      .then((result) => {
      if(result.status == 200){
        alert("email successfully sent")
      }
      }, (error) => {
        console.log(error.text);
      });
    e.target.reset()
  };




  return (
    <>
      <section id='contact'>
        <h5>Get In Touch</h5>
        <h2>Contact Me</h2>
        <div className="container contact_container">


          {/*START OF CONTACT OPTIONS*/}
          <Fade left cascade><div className="contact_options">
            <article className="contact_option">
              <MdOutlineEmail className="contact_option_icon" />
              <h4>Email</h4>
              <h5>hariss.ali9211@gmail.com</h5>
              <a href="mailto: hariss.ali9211@gmail.com" target="_blank"> Send a message </a>
            </article>
            <article className="contact_option">
              <ImWhatsapp className="contact_option_icon" />
              <h4>What'sApp</h4>
              <h5>+92 3012743740</h5>
              <a href="https://wa.me/+923012743740" target="_blank"> Send a message </a>
            </article>
          </div></Fade>
          {/*END OF CONTACT OPTIONS*/}



          <form ref={form} onSubmit={sendEmail} autocomplete="off">
            {/* <label className="label-text">Full Name :</label> */}
            <input type="text" name='name' placeholder='Your Full Name' required />
            {/* <label className="label-text">Subject :</label> */}
            <input type="text" name='subject' placeholder='Subject' required />
            {/* <label className="label-text">E-mail :</label> */}
            <input type="email" name='email' placeholder='Your Email' required />
            {/* <label className="label-text">Message :</label> */}
            <textarea name="message" rows="5" placeholder="Your Message" required />
            <button type='submit' className="btn btn-primary">Send Message</button>
          </form>

        </div>
      </section>
    </>
  )
}

export default contact