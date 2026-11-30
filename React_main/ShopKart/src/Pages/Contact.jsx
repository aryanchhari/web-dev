import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section py-5">
      <div className="container">
        <div className="contact-card bg-white rounded-4 shadow-sm p-4 p-md-5">
          <div className="row">
            <aside className="col-12 col-md-6 col-lg-4">
              {/* Contact Information */}
              <div className="d-flex align-items-start gap-3 mb-5">
                <div className="contact-icon border rounded-3">
                  <img src="/icons/chat-icon.png" alt="" className="contact-icon-image" />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Chat with us</h5>
                  <p className="text-secondary small mb-3">Our friendly team is here to help.</p>
                  <a href="mailto:support@shopkart.com" className="contact-link small fw-bold">
                    support@shopkart.com
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3 mb-5">
                <div className="contact-icon border rounded-3">
                  <img src="/icons/contact-call.png" alt="" className="contact-icon-image" />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Call us</h5>
                  <p className="text-secondary small mb-3">Mon - Sat from 9AM to 6PM.</p>
                  <a href="tel:+919876543210" className="contact-link small fw-bold">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="d-flex align-items-start gap-3 mb-5">
                <div className="contact-icon border rounded-3">
                  <img src="/icons/location.png" alt="" className="contact-icon-image" />
                </div>
                <div>
                  <h5 className="fw-bold mb-2">Visit our office</h5>
                  <p className="text-secondary small mb-3">Come say hello at our office.</p>
                  <p className="small fw-bold mb-0">
                    123 Shopping Street,<br />
                    Bangalore, Karnataka 560001
                  </p>
                </div>
              </div>

              {/* Map - sample city location */}
              <iframe
                className="contact-map w-100 rounded-3"
                src="https://maps.google.com/maps?q=Bengaluru%2C%20Karnataka%2C%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
                title="Map of Bangalore, Karnataka"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>

              <hr className="my-4" />

              {/* Social Media Icons */}
              <h5 className="fw-bold mb-3">Follow us</h5>
              <div className="d-flex flex-wrap gap-2">
                <span className="contact-social border rounded-3">
                  <img src="/icons/contact-facebook.png" alt="Facebook" className="contact-social-image" />
                </span>
                <span className="contact-social border rounded-3">
                  <img src="/icons/contact-twitter.png" alt="Twitter" className="contact-social-image" />
                </span>
                <span className="contact-social border rounded-3">
                  <img src="/icons/contact-x.png" alt="X" className="contact-social-image" />
                </span>
                <span className="contact-social border rounded-3">
                  <img src="/icons/contact-youtube.png" alt="YouTube" className="contact-social-image" />
                </span>
                <span className="contact-social border rounded-3">
                  <img src="/icons/contact-instagram.png" alt="Instagram" className="contact-social-image" />
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
