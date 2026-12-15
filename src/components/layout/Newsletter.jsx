import { useState } from 'react'
import { IoSend } from 'react-icons/io5'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setDone(true)
    setEmail('')
  }

  return (
    <div>
      <h3 className="mb-6 text-lg font-semibold text-black md:mb-9">Stay Updated</h3>
      <form onSubmit={submit} className="flex bg-card">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => { setEmail(e.target.value); setDone(false) }}
          placeholder="Enter your email"
          aria-label="Email address"
          className="min-w-0 flex-1 px-4 py-3 outline-gold"
        />
        <button type="submit" aria-label="Subscribe" className="grid w-14 place-items-center bg-accent text-white">
          <IoSend />
        </button>
      </form>
      <p role="status" className="mt-3 text-sm text-gold">{done && 'Thanks for subscribing!'}</p>
    </div>
  )
}
