
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/3 bg-slate-900 p-12 text-white">
            <h3 className="text-3xl font-display font-bold mb-8 uppercase italic">Get in Touch</h3>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <i className="fa-solid fa-location-dot text-amber-500 mt-1"></i>
                <div>
                  <h5 className="font-bold mb-1">Corporate HQ</h5>
                  <p className="text-slate-400 text-sm">1200 Smith St, Floor 45<br />Houston, TX 77002</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <i className="fa-solid fa-phone text-amber-500 mt-1"></i>
                <div>
                  <h5 className="font-bold mb-1">Direct Line</h5>
                  <p className="text-slate-400 text-sm">+1 (713) 555-0198</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <i className="fa-solid fa-envelope text-amber-500 mt-1"></i>
                <div>
                  <h5 className="font-bold mb-1">Inquiries</h5>
                  <p className="text-slate-400 text-sm">sales@sinotek-storage.com</p>
                </div>
              </div>
            </div>
            
            <div className="mt-20 pt-10 border-t border-slate-800">
              <div className="flex space-x-6 text-2xl">
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="fa-brands fa-linkedin"></i></a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors"><i className="fa-brands fa-square-x-twitter"></i></a>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3 p-12">
            <h4 className="text-2xl font-display font-bold text-slate-900 mb-8 uppercase italic">Request Capacity Reservation</h4>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Full Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="John Smith" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Company Email</label>
                <input type="email" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="jsmith@energycorp.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Storage Type</label>
                <select className="w-full bg-slate-50 border border-slate-200 p-3 rounded-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all">
                  <option>Crude Oil (WTI)</option>
                  <option>Refined Products</option>
                  <option>Condensate</option>
                  <option>LPG</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Requested Capacity (BBL)</label>
                <input type="number" className="w-full bg-slate-50 border border-slate-200 p-3 rounded-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="50,000" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs uppercase font-bold text-slate-500 tracking-wider">Detailed Message</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 p-3 rounded-sm focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="Specify term length, blending needs, etc."></textarea>
              </div>
              <button className="md:col-span-2 bg-amber-600 hover:bg-amber-500 text-slate-900 p-4 font-bold uppercase tracking-widest rounded-sm shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99]">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
