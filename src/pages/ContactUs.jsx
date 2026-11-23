import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Footer from '../components/Footer';
import { 
  Mail, Phone, MapPin, Send, MessageSquare, 
  User, Smartphone, HelpCircle, CheckCircle, AlertCircle, Clock, ChevronRight
} from 'lucide-react';
import { createSupportTicket } from '../apis/websiteApi';

const ContactUs = () => {
  const { colors } = useTheme();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    category: 'Other Query',
    subject: '',
    message: '',
    source: 'Website'
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' or 'error'
  const [messageText, setMessageText] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    setMessageText('');

    try {
      const response = await createSupportTicket(formData);
      if (response.success) {
        setStatus('success');
        setMessageText('Thank you! Your query has been submitted successfully. We will get back to you soon.');
        setFormData({
          name: '',
          email: '',
          mobile: '',
          category: 'Other Query',
          subject: '',
          message: '',
          source: 'Website'
        });
      } else {
        setStatus('error');
        setMessageText(response.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setMessageText('Unable to connect to the server. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const contactDetails = [
    {
      icon: <Phone size={22} />,
      title: 'Call Us',
      details: ['+91 6393430756'],
      color: colors.primary,
      bgColor: `${colors.primary}10`,
      borderColor: `${colors.primary}20`
    },
    {
      icon: <Mail size={22} />,
      title: 'Email Us',
      details: ['digicoderstech@gmail.com'],
      color: colors.secondary,
      bgColor: `${colors.secondary}10`,
      borderColor: `${colors.secondary}20`
    },
    {
      icon: <MapPin size={22} />,
      title: 'Visit Us',
      details: ['2nd Floor, B, 36, near Ram Ram Bank Chauraha,', 'Sector O, Aliganj, Lucknow, Uttar Pradesh 226021'],
      color: '#EAB308',
      bgColor: '#EAB30810',
      borderColor: '#EAB30825'
    },
    {
      icon: <Clock size={22} />,
      title: 'Working Hours',
      details: ['Mon - Fri, 9:00 AM - 6:00 PM'],
      color: colors.primary,
      bgColor: `${colors.primary}10`,
      borderColor: `${colors.primary}20`
    }
  ];

  return (
    <div className="w-full min-h-screen overflow-x-hidden pt-14" style={{ backgroundColor: '#FAF9F6' }}>
      
      {/* Hero Header Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-4 pb-12 z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 backdrop-blur-md shadow-sm"
            style={{ 
              backgroundColor: `${colors.primary}10`,
              border: `1px solid ${colors.primary}20`
            }}
          >
            <MessageSquare size={15} style={{ color: colors.primary }} />
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: colors.primary }}>
              Get In Touch
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-5 tracking-tight leading-tight" style={{ color: colors.textPrimary }}>
            We'd Love to <span style={{ color: colors.primary }}>Hear From You</span>
          </h1>
          
          <p className="text-base sm:text-lg leading-relaxed opacity-95" style={{ color: colors.textSecondary }}>
            Have questions about our training courses, app features, or career opportunities? Reach out, and our expert support team will assist you shortly!
          </p>
        </div>
      </section>

      {/* Main Layout Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              {contactDetails.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-4 p-5 rounded-2xl border bg-white/80 backdrop-blur-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group"
                  style={{ 
                    borderColor: `${colors.border}15`,
                    boxShadow: '0 10px 30px -15px rgba(0,0,0,0.05)'
                  }}
                >
                  <div className="p-3 rounded-xl flex-shrink-0 flex items-center justify-center self-center transition-transform group-hover:scale-110" 
                    style={{ 
                      backgroundColor: item.bgColor,
                      border: `1px solid ${item.borderColor}`,
                      color: item.color
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold uppercase tracking-wider mb-1" style={{ color: colors.textSecondary }}>{item.title}</h3>
                    {item.details.map((detail, dIdx) => (
                      <p key={dIdx} className="text-base font-semibold leading-relaxed" style={{ color: colors.textPrimary }}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Embedded Location Map Card */}
            <div 
              className="rounded-3xl overflow-hidden border p-2.5 bg-white shadow-lg flex-1 min-h-[260px] flex flex-col"
              style={{ 
                borderColor: `${colors.border}15`,
                boxShadow: '0 20px 40px -20px rgba(0,0,0,0.05)'
              }}
            >
              <iframe 
                title="DigiCoders Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.028975971485!2d80.9470183!3d26.9046469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd90f852511b%3A0xea3004cdf494ecbb!2sDigiCoders%20Technologies%20Private%20Limited!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="w-full h-full rounded-2xl border-0 flex-1 min-h-[220px]" 
                allowFullScreen="" 
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Support Form Card */}
          <div 
            className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border shadow-2xl relative overflow-hidden flex flex-col justify-between"
            style={{ 
              borderColor: `${colors.border}15`,
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.08)'
            }}
          >
            {/* Top decorative solid bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5" style={{ backgroundColor: colors.primary }}></div>
            
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2" style={{ color: colors.textPrimary }}>Send us a message</h2>
              <p className="text-sm mb-6 opacity-80" style={{ color: colors.textSecondary }}>Fill out the form below, and we'll reply to your query as soon as possible.</p>
              
              {status && (
                <div 
                  className={`flex gap-3 p-4.5 rounded-2xl mb-6 text-sm border font-medium`}
                  style={{ 
                    backgroundColor: status === 'success' ? '#F0FDF4' : '#FEF2F2',
                    borderColor: status === 'success' ? '#DCFCE7' : '#FEE2E2',
                    color: status === 'success' ? '#166534' : '#991B1B'
                  }}
                >
                  {status === 'success' ? <CheckCircle size={20} className="shrink-0 text-emerald-600" /> : <AlertCircle size={20} className="shrink-0 text-red-600" />}
                  <span>{messageText}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider block opacity-75" style={{ color: colors.textPrimary }}>Full Name *</label>
                    <div className="relative">
                      <User size={17} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 transition-colors duration-300" style={{ color: colors.textPrimary }} />
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full pl-11 pr-4 py-3 rounded-2xl border outline-none text-sm transition-all duration-300 bg-slate-50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                        style={{ color: colors.textPrimary }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider block opacity-75" style={{ color: colors.textPrimary }}>Email Address *</label>
                    <div className="relative">
                      <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 transition-colors duration-300" style={{ color: colors.textPrimary }} />
                      <input 
                        type="email" 
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full pl-11 pr-4 py-3 rounded-2xl border outline-none text-sm transition-all duration-300 bg-slate-50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                        style={{ color: colors.textPrimary }}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider block opacity-75" style={{ color: colors.textPrimary }}>Mobile Number</label>
                    <div className="relative">
                      <Smartphone size={17} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40 transition-colors duration-300" style={{ color: colors.textPrimary }} />
                      <input 
                        type="tel" 
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="+91 99999 99999"
                        className="w-full pl-11 pr-4 py-3 rounded-2xl border outline-none text-sm transition-all duration-300 bg-slate-50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                        style={{ color: colors.textPrimary }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider block opacity-75" style={{ color: colors.textPrimary }}>Query Category *</label>
                    <div className="relative">
                      <HelpCircle size={17} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40" style={{ color: colors.textPrimary }} />
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full pl-11 pr-10 py-3 rounded-2xl border outline-none text-sm appearance-none cursor-pointer transition-all duration-300 bg-slate-50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                        style={{ color: colors.textPrimary }}
                      >
                        <option value="Course Query">Course Query</option>
                        <option value="Payment & Refund">Payment & Refund</option>
                        <option value="Job & Internship">Job & Internship</option>
                        <option value="Certificate Issue">Certificate Issue</option>
                        <option value="Technical Problem">Technical Problem</option>
                        <option value="Other Query">Other Query</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                        <ChevronRight size={16} className="rotate-90" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider block opacity-75" style={{ color: colors.textPrimary }}>Subject *</label>
                  <input 
                    type="text" 
                    required
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Briefly state the topic of your query"
                    className="w-full px-4 py-3 rounded-2xl border outline-none text-sm transition-all duration-300 bg-slate-50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                    style={{ color: colors.textPrimary }}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider block opacity-75" style={{ color: colors.textPrimary }}>Your Message *</label>
                  <textarea 
                    required
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write details of your query here..."
                    className="w-full px-4 py-3.5 rounded-2xl border outline-none text-sm resize-none transition-all duration-300 bg-slate-50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
                    style={{ color: colors.textPrimary }}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl font-bold text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.01] active:scale-95 cursor-pointer disabled:opacity-50 disabled:scale-100 group"
                  style={{ 
                    backgroundColor: colors.primary
                  }}
                >
                  {loading ? 'Submitting...' : 'Send Message'}
                  <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
