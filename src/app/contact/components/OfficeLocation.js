import React from 'react';

const OfficeLocation = () => {
  return (
    <section className="bg-[#6b704c] text-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Side */}
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-serif mb-6">The Office</h2>
            <p className="text-stone-200 text-lg leading-relaxed max-w-sm">
              123th Street 45 W,<br />
              Santa Monica, CA 90401
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-serif mb-4">Hours</h3>
            <ul className="space-y-2 text-stone-200">
              <li className="flex justify-between max-w-[200px]">
                <span>Mon — Fri</span>
                <span>10am – 6pm</span>
              </li>
              <li className="flex justify-between max-w-[200px] text-stone-400">
                <span>Sat — Sun</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
          
          <button className="bg-white text-[#6b704c] px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-stone-100 transition-all">
            Get Directions
          </button>
        </div>

        {/* Map Side */}
        <div className="relative h-[400px] w-full rounded-xl overflow-hidden shadow-2xl grayscale contrast-125">
          {/* Replace this iframe src with an actual Google Maps embed link for the Santa Monica address */}
          <iframe
            title="Office Map"
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.733248043702!2d-118.49615352342555!3d34.0122346198031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2a4d040854605%3A0xc3f94672e8c6f790!2sSanta%20Monica%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            allowFullScreen
          ></iframe>
        </div>

      </div>
    </section>
  );
};

export default OfficeLocation;