'use client'
import { useState } from 'react'
import Turnstile from 'react-turnstile'

export default function Contact() {
  const [status, setStatus] = useState('')
  const [statusType, setStatusType] = useState<'success' | 'error' | ''>('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [sending, setSending] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const token = captchaToken

    setSending(true)
    setSubmitted(true)
    setStatusType('')

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: (form.elements.namedItem('name') as HTMLInputElement).value,
        email: (form.elements.namedItem('email') as HTMLInputElement).value,
        message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
        token,
      })
    })

    if (res.ok) {
      setStatus('Message sent!')
      setStatusType('success')
      form.reset()
    } else {
      setStatus('Failed to send message')
      setStatusType('error')
    }
    setSending(false)
  }

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4 text-center text-black">Contact Us</h1>
      {submitted ? (
        <p
          className={`text-sm mt-2 ${
            statusType === 'success'
              ? 'text-green-600'
              : statusType === 'error'
              ? 'text-red-600'
              : ''
          }`}
        >
          {sending ? 'Sending...' : status}
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input id="name" name="name" type="text" required className="mt-1 block w-full border rounded p-2" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input id="email" name="email" type="email" required className="mt-1 block w-full border rounded p-2" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea id="message" name="message" required rows={5} className="mt-1 block w-full border rounded p-2"></textarea>
          </div>
          <Turnstile
            sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
            onSuccess={(token) => setCaptchaToken(token)}
          />
          <button type="submit" disabled={sending} className="px-4 py-2 bg-blue-600 text-white rounded disabled:bg-gray-400">
            {sending ? 'Sending...' : 'Send'}
          </button>
        </form>
      )}
    </div>
  )
}
