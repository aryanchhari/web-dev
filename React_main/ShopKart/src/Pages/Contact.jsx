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
                  <h5 className="fw-bold mb-2">Visit our location</h5>
                  <p className="text-secondary small mb-3">Sample location for this project.</p>
                  <p className="small fw-bold mb-0">
                    Itvedant Education, 1st Floor,<br />
                    Bhandarkar Bhavan, S.V. Road,<br />
                    Opp. Borivali Railway Station,<br />
                    Borivali West, Mumbai 400092
                  </p>
                </div>
              </div>

              {/* Map - sample location for the project */}
              <iframe
                className="contact-map w-100 rounded-3"
                src="https://maps.google.com/maps?q=Itvedant%20Education%2C%20Bhandarkar%20Bhavan%2C%20Borivali%20West%2C%20Mumbai%2C%20Maharashtra%20400092%2C%20India&z=17&output=embed"
                title="Map of Itvedant Education, Borivali West, Mumbai"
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
