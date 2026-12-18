'use client';

import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import PageHero from '../components/PageHero';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import Lottie from '../components/LottiePlayer';
import contactAnimation from '../animtedSVG/contact.json';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  User,
  Smartphone,
  HelpCircle,
  CheckCircle,
  AlertCircle,
  Clock,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { createSupportTicket } from '../apis/websiteApi';

const CONTAINER_CLASS = 'w-full max-w-[1480px] mx-auto px-4 sm:px-8 lg:px-12';
const CARD_SHADOW = {
  backgroundColor: '#FFFFFF',
  border: '1px solid #E2E8F0',
  boxShadow: '0 8px 26px rgba(0, 17, 63, 0.06)',
};

const ContactUs = () => {
  const { colors } = useTheme();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    category: 'Other Query',
    subject: '',
    message: '',
    source: 'Website',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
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
        const ticketToken = response?.data?.ticketToken;
        setStatus('success');
        setMessageText(
          `Thank you! Your query has been submitted successfully.${
            ticketToken ? ` Your Complaint Token: ${ticketToken}.` : ''
          } We will get back to you soon.`
        );
        setFormData({
          name: '',
          email: '',
          mobile: '',
          category: 'Other Query',
          subject: '',
          message: '',
          source: 'Website',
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
      icon: <Phone size={20} />,
      title: 'Call Us Directly',
      details: ['+91 9198483820'],
      href: 'tel:+919198483820',
      color: colors.primary,
      bgColor: `${colors.primary}12`,
    },
    {
      icon: <Mail size={20} />,
      title: 'Email Support',
      details: ['info@codersadda.com'],
      href: 'mailto:info@codersadda.com',
      color: '#10B981',
      bgColor: '#10B98114',
    },
    {
      icon: <MapPin size={20} />,
      title: 'Campus Address',
      details: ['2nd Floor, B-36, Near Ram Ram Bank Chauraha, Sector O, Aliganj, Lucknow 226021'],
      color: '#dca85d',
      bgColor: '#dca85d18',
    },
    {
      icon: <Clock size={20} />,
      title: 'Working Hours',
      details: ['Mon – Fri: 9:00 AM – 6:00 PM', 'Saturday Support Available'],
      color: '#8B5CF6',
      bgColor: '#8B5CF614',
    },
  ];

  return (
    <div
      className="w-full min-h-screen overflow-x-clip bg-slate-50/40"
      style={{ fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Hero Header Section */}
      <PageHero
        badgeIcon={<MessageSquare size={14} />}
        badgeText="GET IN TOUCH"
        title="We'd Love to"
        highlight="Hear From You"
        description="Have questions about our training courses, app features, assessments, or career guidance? Reach out and our support team will assist you shortly."
        rightContent={
          <div
            className="w-full max-w-lg rounded-lg p-4 sm:p-6"
            style={{
              background: 'linear-gradient(145deg, #F8FAFC 0%, #F0F6FF 55%, #FFFFFF 100%)',
              border: `1px solid ${colors.border}`,
              boxShadow: '0 20px 50px rgba(0, 17, 63, 0.06)',
            }}
          >
            <Lottie
              animationData={contactAnimation}
              loop={true}
              autoplay={true}
              className="w-full h-[240px] sm:h-[280px]"
            />
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="tel:+919198483820"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border bg-white transition-all hover:-translate-y-0.5 shadow-sm"
            style={{
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          >
            <Phone size={15} style={{ color: colors.primary }} />
            <span>+91 9198483820</span>
          </a>
          <a
            href="mailto:info@codersadda.com"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border bg-white transition-all hover:-translate-y-0.5 shadow-sm"
            style={{
              borderColor: colors.border,
              color: colors.textPrimary,
            }}
          >
            <Mail size={15} style={{ color: colors.primary }} />
            <span>info@codersadda.com</span>
          </a>
        </div>
      </PageHero>

      {/* Contact Info Cards Row */}
      <section className={`${CONTAINER_CLASS} pt-8 sm:pt-10 pb-6`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {contactDetails.map((item, idx) => (
            <ScrollReveal
              key={idx}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={(idx % 4) * 70}
              className="h-full"
            >
              <div
                className="p-5 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between h-full"
                style={CARD_SHADOW}
              >
                <div>
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: item.bgColor, color: item.color }}
                  >
                    {item.icon}
                  </div>
                  <h3
                    className="text-xs font-bold uppercase tracking-wider mb-1.5"
                    style={{ color: colors.textSecondary }}
                  >
                    {item.title}
                  </h3>
                  {item.details.map((detail, dIdx) =>
                    item.href ? (
                      <a
                        key={dIdx}
                        href={item.href}
                        className="block text-sm sm:text-base font-bold leading-snug hover:text-[#004bfe] transition-colors break-words"
                        style={{ color: colors.textPrimary }}
                      >
                        {detail}
                      </a>
                    ) : (
                      <p
                        key={dIdx}
                        className="text-sm font-medium leading-relaxed break-words"
                        style={{ color: colors.textPrimary }}
                      >
                        {detail}
                      </p>
                    )
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Main Split Card: Message Form + Location Map */}
      <section className={`${CONTAINER_CLASS} pb-14 pt-2`}>
        <div
          className="rounded-xl p-5 sm:p-8 lg:p-10 bg-white border"
          style={{
            borderColor: colors.border,
            boxShadow: '0 14px 40px rgba(0, 17, 63, 0.08)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left/Main Column: Support Form */}
            <ScrollReveal direction="left" className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="mb-6">
                  <span
                    className="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider mb-2"
                    style={{ backgroundColor: colors.bgAccent, color: colors.primary }}
                  >
                    SUPPORT &amp; INQUIRY
                  </span>
                  <h2
                    className="text-2xl sm:text-3xl font-bold tracking-tight"
                    style={{ color: colors.textPrimary }}
                  >
                    Send us a <span style={{ color: colors.primary }}>Message</span>
                  </h2>
                  <p className="text-sm mt-1.5" style={{ color: colors.textSecondary }}>
                    Fill out the form below and our team will respond to your query as soon as possible.
                  </p>
                </div>

                {status && (
                  <div
                    className="flex items-start gap-3 p-3.5 rounded-lg mb-5 text-sm border font-medium"
                    style={{
                      backgroundColor: status === 'success' ? '#F0FDF4' : '#FEF2F2',
                      borderColor: status === 'success' ? '#BBF7D0' : '#FECACA',
                      color: status === 'success' ? '#166534' : '#991B1B',
                    }}
                  >
                    {status === 'success' ? (
                      <CheckCircle size={18} className="shrink-0 mt-0.5 text-emerald-600" />
                    ) : (
                      <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-600" />
                    )}
                    <span>{messageText}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        className="text-xs font-bold uppercase tracking-wider block"
                        style={{ color: colors.textSecondary }}
                      >
                        Full Name *
                      </label>
                      <div className="relative">
                        <User
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50"
                          style={{ color: colors.textPrimary }}
                        />
                        <input
                          type="text"
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your name"
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border outline-none text-sm transition-all bg-slate-50/70 border-slate-200 focus:bg-white focus:border-[#004bfe]"
                          style={{ color: colors.textPrimary }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        className="text-xs font-bold uppercase tracking-wider block"
                        style={{ color: colors.textSecondary }}
                      >
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50"
                          style={{ color: colors.textPrimary }}
                        />
                        <input
                          type="email"
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border outline-none text-sm transition-all bg-slate-50/70 border-slate-200 focus:bg-white focus:border-[#004bfe]"
                          style={{ color: colors.textPrimary }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        className="text-xs font-bold uppercase tracking-wider block"
                        style={{ color: colors.textSecondary }}
                      >
                        Mobile Number
                      </label>
                      <div className="relative">
                        <Smartphone
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50"
                          style={{ color: colors.textPrimary }}
                        />
                        <input
                          type="tel"
                          name="mobile"
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="+91 99999 99999"
                          className="w-full pl-10 pr-4 py-2.5 rounded-lg border outline-none text-sm transition-all bg-slate-50/70 border-slate-200 focus:bg-white focus:border-[#004bfe]"
                          style={{ color: colors.textPrimary }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        className="text-xs font-bold uppercase tracking-wider block"
                        style={{ color: colors.textSecondary }}
                      >
                        Query Category *
                      </label>
                      <div className="relative">
                        <HelpCircle
                          size={15}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-50"
                          style={{ color: colors.textPrimary }}
                        />
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          className="w-full pl-10 pr-9 py-2.5 rounded-lg border outline-none text-sm appearance-none cursor-pointer transition-all bg-slate-50/70 border-slate-200 focus:bg-white focus:border-[#004bfe]"
                          style={{ color: colors.textPrimary }}
                        >
                          <option value="Course Query">Course Query</option>
                          <option value="Payment & Refund">Payment &amp; Refund</option>
                          <option value="Job & Internship">Job &amp; Internship</option>
                          <option value="Certificate Issue">Certificate Issue</option>
                          <option value="Technical Problem">Technical Problem</option>
                          <option value="Other Query">Other Query</option>
                        </select>
                        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                          <ChevronRight size={15} className="rotate-90" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-bold uppercase tracking-wider block"
                      style={{ color: colors.textSecondary }}
                    >
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Briefly state the topic of your query"
                      className="w-full px-3.5 py-2.5 rounded-lg border outline-none text-sm transition-all bg-slate-50/70 border-slate-200 focus:bg-white focus:border-[#004bfe]"
                      style={{ color: colors.textPrimary }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      className="text-xs font-bold uppercase tracking-wider block"
                      style={{ color: colors.textSecondary }}
                    >
                      Your Message *
                    </label>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write details of your query here..."
                      className="w-full px-3.5 py-2.5 rounded-lg border outline-none text-sm resize-none transition-all bg-slate-50/70 border-slate-200 focus:bg-white focus:border-[#004bfe]"
                      style={{ color: colors.textPrimary }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-8 rounded-lg font-semibold text-sm text-white shadow-md hover:opacity-95 transition-all cursor-pointer disabled:opacity-50 group"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <span>{loading ? 'Submitting...' : 'Send Message'}</span>
                    <Send
                      size={15}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    />
                  </button>
                </form>
              </div>
            </ScrollReveal>

            {/* Right Column: Embedded Map + Direct Support Box */}
            <ScrollReveal direction="right" delay={100} className="lg:col-span-5 flex flex-col gap-5">
              <div
                className="rounded-xl overflow-hidden border bg-slate-100 flex-1 min-h-[340px] flex flex-col"
                style={{ borderColor: colors.border }}
              >
                <iframe
                  title="DigiCoders Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.028975971485!2d80.9470183!3d26.9046469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfd90f852511b%3A0xea3004cdf494ecbb!2sDigiCoders%20Technologies%20Private%20Limited!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 flex-1 min-h-[300px]"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div
                className="p-5 rounded-xl text-white flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-4"
                style={{
                  background: 'linear-gradient(135deg, #00113f 0%, #004bfe 100%)',
                }}
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200 mb-1">
                    VISIT OUR TRAINING CENTER
                  </p>
                  <p className="text-sm font-semibold text-white">
                    DigiCoders Technologies, Sector O, Aliganj, Lucknow
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=DigiCoders+Technologies+Private+Limited+Lucknow"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-[#00113f] font-bold text-xs shrink-0 hover:bg-blue-50 transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactUs;
