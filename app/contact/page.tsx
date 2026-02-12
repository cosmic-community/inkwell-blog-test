import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with us. Send us a message and we\'ll get back to you.',
}

export default function ContactPage() {
  return (
    <div className="container-blog py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
          Contact Us
        </h1>
        <p className="mt-3 text-lg text-ink-500 leading-relaxed">
          Have a question, feedback, or just want to say hello? Fill out the form below and we&apos;ll get back to you as soon as possible.
        </p>
      </div>

      <div className="max-w-2xl">
        <ContactForm />
      </div>
    </div>
  )
}