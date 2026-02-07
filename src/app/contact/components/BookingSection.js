import React from 'react';

const BookingSection = () => {
  return (
    <section className="bg-[#f4f1ee] py-16 px-6 md:px-12 lg:px-24 font-sans text-[#2d332d]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Header Section */}
        <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#1a2e1a]">
          Book an appointment.
        </h2>
        <p className="text-lg leading-relaxed mb-12 text-gray-700 max-w-2xl mx-auto">
          Ready to take the next step? You can schedule an initial consultation or 
          a therapy session directly through the portal below. I offer both in-person 
          visits at my Santa Monica office and secure telehealth sessions.
        </p>

        {/* The "Form" / Widget Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-8 md:p-12 transition-all hover:shadow-md">
          <div className="flex flex-col items-center">
            <div className="bg-[#e8e4e1] p-4 rounded-full mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-[#4a5d4a]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            
            <h3 className="text-2xl font-semibold mb-2">Secure Client Portal</h3>
            <p className="text-gray-500 mb-8 text-center max-w-md">
              Our scheduling is HIPAA-compliant to ensure your privacy and data security.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <button className="bg-[#1a2e1a] text-white px-8 py-4 rounded-lg font-medium hover:bg-[#2d4a2d] transition-colors duration-300 shadow-lg">
                Schedule New Appointment
              </button>
              <button className="bg-transparent border border-[#1a2e1a] text-[#1a2e1a] px-8 py-4 rounded-lg font-medium hover:bg-stone-50 transition-colors duration-300">
                Existing Client Login
              </button>
            </div>
            
            <p className="mt-8 text-sm text-gray-400 italic">
              *For urgent clinical matters, please call 911 or visit your nearest emergency room.
            </p>
          </div>
        </div>

        {/* Office Detail Footer */}
        <div className="mt-12 text-sm text-[#4a5d4a] uppercase tracking-widest font-semibold">
          Santa Monica, CA — 123th Street 45 W
        </div>
      </div>
    </section>
  );
};

export default BookingSection;