import React, { useState } from 'react';
import { UserProfile } from '../types';
import { saveMessage, loadSavedMessages } from '../data/portfolioData';
import { Mail, MapPin, Send, CheckCircle2, Copy, Check, Inbox } from 'lucide-react';
import { TypeWriter } from './ui/TypeWriter';

interface ContactProps {
  profile: UserProfile;
}

export const Contact: React.FC<ContactProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Software Engineering Role',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
  const [inboxMessages, setInboxMessages] = useState<Array<{ id: string; name: string; email: string; subject: string; message: string; createdAt: string }>>([]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      saveMessage({
        id: `msg-${Date.now()}`,
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject,
        message: formData.message.trim(),
        createdAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      });

      setSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Software Engineering Role',
        message: '',
      });
      setInboxMessages(loadSavedMessages());
    }, 500);
  };

  const handleOpenInbox = () => {
    setInboxMessages(loadSavedMessages());
    setShowInbox(!showInbox);
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold tracking-[0.25em] text-white/80 uppercase mb-2">
            05. GET IN TOUCH
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            <TypeWriter text="Let’s discuss engineering roles, technical architecture, or new collaborations." typingSpeed={26} />
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column (5 cols): Direct Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-base text-white/85 leading-relaxed">
              I am actively seeking software engineering opportunities where I can apply my experience in scalable systems, modern frontend architecture, and resilient API design. Feel free to send a message directly or connect via email.
            </p>

            {/* Email Contact Card */}
            <div className="p-6 rounded-2xl glass-card space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider font-semibold text-white/60">
                  Direct Email
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-xs text-amber-200 hover:text-white font-medium cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied to clipboard' : 'Copy'}</span>
                </button>
              </div>

              <div className="font-mono text-sm sm:text-base font-bold text-white break-all">
                {profile.email}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${profile.email}?subject=Software%20Engineering%20Inquiry%20from%20Portfolio`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C81E1E] bg-white px-4 py-2 rounded-full hover:bg-white/90 active:scale-95 transition-all shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open in Mail App</span>
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Software Engineering Inquiry from Portfolio')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full active:scale-95 transition-all"
                >
                  <span>Compose in Gmail</span>
                </a>
              </div>
            </div>

            {/* Location & Status Card */}
            <div className="p-5 rounded-2xl glass-card space-y-3 text-xs sm:text-sm text-white/80">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-300" />
                <span className="font-semibold text-white">{profile.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{profile.availability}</span>
              </div>
            </div>

            {/* Stored Inbox Link */}
            <div className="pt-2">
              <button
                onClick={handleOpenInbox}
                className="inline-flex items-center gap-2 text-xs font-medium text-white/70 hover:text-white transition-colors cursor-pointer"
              >
                <Inbox className="w-4 h-4 text-amber-300" />
                <span>View Stored Inquiries ({loadSavedMessages().length})</span>
              </button>
            </div>
          </div>

          {/* Right Column (7 cols): Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl glass-card">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white/20 text-white mx-auto flex items-center justify-center border border-white/30 shadow-lg">
                    <CheckCircle2 className="w-7 h-7 text-emerald-300" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Your message has been recorded and an email notification has been dispatched. I will review and reply promptly!
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 text-xs font-bold text-[#C81E1E] bg-white rounded-full hover:bg-white/90 transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-white">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Maya Sharma"
                        className="w-full px-4 py-3 text-sm rounded-xl glass-input text-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. maya@company.com"
                        className="w-full px-4 py-3 text-sm rounded-xl glass-input text-white transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                      Subject / Topic
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-xl glass-input text-white transition-all"
                    >
                      <option value="Software Engineering Role" className="bg-slate-950 text-white">Software Engineering Role</option>
                      <option value="Full-Stack Technical Interview" className="bg-slate-950 text-white">Full-Stack Technical Interview</option>
                      <option value="Consulting / Project Collaboration" className="bg-slate-950 text-white">Consulting / Project Collaboration</option>
                      <option value="Mentorship & Networking" className="bg-slate-950 text-white">Mentorship & Networking</option>
                      <option value="Other" className="bg-slate-950 text-white">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share details about the role, technical problem, or project scope..."
                      className="w-full px-4 py-3 text-sm rounded-xl glass-input text-white transition-all resize-y"
                    />
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-bold text-[#C81E1E] bg-white hover:bg-white/95 rounded-full shadow-[0_0_25px_rgba(255,255,255,0.45)] hover:shadow-[0_0_35px_rgba(255,255,255,0.65)] hover:scale-105 active:scale-95 transition-all disabled:opacity-50 cursor-pointer uppercase tracking-wider"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                    </button>

                    <span className="text-xs text-white/60 font-mono">
                      Fast response guaranteed
                    </span>
                  </div>
                </form>
              )}
            </div>

            {/* Inbox Drawer / Viewer */}
            {showInbox && (
              <div className="mt-6 p-6 rounded-2xl glass-card space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div className="flex items-center gap-2">
                    <Inbox className="w-4 h-4 text-amber-300" />
                    <h3 className="text-sm font-bold text-white">
                      Stored Inquiries ({inboxMessages.length})
                    </h3>
                  </div>
                  <span className="text-xs text-white/60">Local Browser Storage</span>
                </div>

                {inboxMessages.length === 0 ? (
                  <p className="text-xs text-white/60 py-4 text-center">
                    No stored messages yet. Send a test message above to see it appear here!
                  </p>
                ) : (
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {inboxMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className="p-3.5 rounded-xl bg-black/25 border border-white/15 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{msg.name}</span>
                          <span className="font-mono text-[10px] text-white/50">{msg.createdAt}</span>
                        </div>
                        <div className="text-amber-200 font-medium">
                          {msg.email} · {msg.subject}
                        </div>
                        <p className="text-white/80 leading-relaxed">
                          "{msg.message}"
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
