import React from 'react';

export default function SiteFooter() {
  return (
    <>
      <style jsx>{`
        :root {
          --footer-bg: #4F4D3D;
          --footer-text: #FFFFFF;
          --footer-text-muted: rgba(255,255,255,0.85);
          --footer-divider: rgba(255,255,255,0.15);
          --footer-section-y: 48px;
          --footer-gap-rows: 18px;
          --footer-gap-cols: 48px;
        }
      `}</style>
      <footer className="w-full bg-[var(--footer-bg)] text-[var(--footer-text)]">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-[var(--footer-section-y)] grid grid-cols-1 md:grid-cols-3 gap-y-[var(--footer-gap-rows)] md:gap-x-[var(--footer-gap-cols)]">
        
        {/* Location Column */}
        <section>
          <h3 className="text-[18px] font-bold tracking-[0.06em] uppercase">
            Location
          </h3>
          <p className="mt-3 text-[14px] leading-[1.7] font-medium text-[var(--footer-text-muted)] max-w-[38ch]">
            Jl. Dipati Ukur No.66C, Lebakgede, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132
          </p>
          <div className="mt-4 w-full h-[200px] rounded-[8px] overflow-hidden shadow-sm bg-black/10">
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
        <section>
          <h3 className="text-[18px] font-bold tracking-[0.06em] uppercase">
            Operational Hours
          </h3>
          <div className="mt-3 space-y-1.5 text-[14px] font-medium text-[var(--footer-text-muted)]">
            <p>10:00 - 22:00</p>
          
          </div>
        </section>

        {/* Contacts Column */}
        <section>
          <h3 className="text-[18px] font-bold tracking-[0.06em] uppercase">
            Contacts
          </h3>
          <div className="mt-3 space-y-2 text-[14px] font-medium text-[var(--footer-text-muted)]">
            <p>+6285141273781</p>
            <p>@the__room19</p>
            <p>theroom19bdg@gmail.com</p>
          </div>
        </section>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-[var(--footer-divider)]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-4 text-[13px] font-medium text-[var(--footer-text-muted)]">
          2024 The Room 19 Library. All rights reserved.
        </div>
      </div>
    </footer>
    </>
  );
}
