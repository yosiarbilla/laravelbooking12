import React from 'react';
import '../../css/footer.css';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      {/* Main Footer Content */}
      <div className="footer-container">
        <div className="footer-main">
          
          {/* Location Column */}
          <section className="footer-section">
            <h3>Location</h3>
            <p className="max-w-[38ch]">
              Jl. Dipati Ukur No.66C, Lebakgede, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132
            </p>
            <div className="footer-map">
              {/* Google Maps iframe or placeholder */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.123456789!2d107.123456789!3d-6.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sJl.%20Dipati%20Ukur%20No.66C%2C%20Lebakgede%2C%20Kecamatan%20Coblong%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040132!5e0!3m2!1sen!2sid!4v1234567890123!5m2!1sen!2sid"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The19Room Library Location"
              />
            </div>
          </section>

          {/* Operational Hours Column */}
          <section className="footer-section">
            <h3>Operational Hours</h3>
            <div className="footer-list">
              <p>10:00 - 22:00</p>
      
            </div>
          </section>

          {/* Contacts Column */}
          <section className="footer-section">
            <h3>Contacts</h3>
            <div className="footer-list">
            <p>+6285141273781</p>
            <p>@the__room19</p>
            <p>theroom19bdg@gmail.com</p>
            </div>
          </section>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright">
        <div className="copyright-content">
        2024 The Room 19 Library. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
