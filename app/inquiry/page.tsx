'use client';

import { useState } from 'react';
import { PageHero } from '@/components/PageHero';
import { db } from '@/lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { products } from '@/constants/site';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function InquiryPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('loading');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      company: String(formData.get('company') || ''),
      role: String(formData.get('role') || ''),
      product: String(formData.get('product') || ''),
      quantity: String(formData.get('quantity') || ''),
      message: String(formData.get('message') || ''),
    };

    if (!data.name || !data.email || !data.message) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    try {
      await addDoc(collection(db, 'inquiries'), {
        ...data,
        status: 'new',
        created_at: serverTimestamp(),
      });

      setStatus('success');
      form.reset();
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(
        err.message || 'Something went wrong. Please try again or contact us directly.'
      );
    }
  };

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Inquiry' }]}
        eyebrow="Inquiry"
        title="Request a Quote"
        description="Fill out the enquiry form with your requirements, and our team will get back to you as soon as possible with the best possible solution."
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {status === 'success' ? (
            <div className="reveal reveal-visible rounded-2xl border border-success/30 bg-success/5 p-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-foreground">Inquiry Submitted!</h2>
              <p className="mt-2 text-base text-muted-foreground">
                Thank you for reaching out. Our team will get back to you as soon as possible.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-muted"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reveal space-y-5 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-foreground">
                    Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-foreground">
                    Email <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-foreground">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-foreground">Company / Business</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Your company name"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="role" className="mb-1.5 block text-sm font-semibold text-foreground">I am a</label>
                  <select
                    id="role"
                    name="role"
                    className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Select your role</option>
                    <option value="Farmer">Farmer</option>
                    <option value="Trader">Trader</option>
                    <option value="Wholesaler">Wholesaler</option>
                    <option value="Business Partner">Business Partner</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="product" className="mb-1.5 block text-sm font-semibold text-foreground">Product of Interest</label>
                  <select
                    id="product"
                    name="product"
                    className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Select a product</option>
                    {products.map((p) => (
                      <option key={p.slug} value={p.name}>{p.name}</option>
                    ))}
                    <option value="Custom">Custom Requirement</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="quantity" className="mb-1.5 block text-sm font-semibold text-foreground">Quantity Required</label>
                <input
                  id="quantity"
                  name="quantity"
                  type="text"
                  className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="e.g. 500 KG, 5 tons, etc."
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-foreground">
                  Message <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Tell us about your requirements..."
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-lg hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-8"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Submit Inquiry
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
