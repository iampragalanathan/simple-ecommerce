import React from 'react';

function Contact() {
  return (
    <section className="section bg-light" id="contact">
      <div className="container text-center">
        <h2>Contact Us</h2>
        <p className="lead">Have questions or feedback? Reach out to us anytime.</p>
        <form className="mt-4">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control mb-2"
                placeholder="Your Name"
              />
              <input
                type="email"
                className="form-control mb-2"
                placeholder="Your Email"
              />
              <textarea
                className="form-control mb-2"
                rows="4"
                placeholder="Your Message"
              ></textarea>
              <button className="btn btn-dark w-100">Send Message</button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;