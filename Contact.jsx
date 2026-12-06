
import { useState } from 'react'

function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('Please fill in all fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('Please enter a valid email address.')
      return
    }

    const subject = encodeURIComponent(
      `Portfolio Contact from ${name}`
    )

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )

    const mailto = `mailto:rasikashanmugam2@gmail.com?subject=${subject}&body=${body}`

    window.location.href = mailto

    setStatus('Your email app is opening. Please send the message there.')
  }

  return (
    <section id="contact" className="contact">
      <p className="intro">LET'S CONNECT</p>
      <h1>Get In Touch</h1>

      <p>
        Have a project idea, collaboration opportunity or
        something interesting to discuss? Feel free to connect.
      </p>

      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Write your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit">Prepare Email ↗</button>

          {status && <p role="status">{status}</p>}
        </form>

        <div className="contact-details">
          <p>
            <strong>Email</strong><br />
            <a href="mailto:rasikashanmugam2@gmail.com">
              rasikashanmugam2@gmail.com
            </a>
          </p>

          <p>
            <strong>GitHub</strong><br />
            <a
              href="https://github.com/rasika-tech08"
              target="_blank"
              rel="noreferrer"
            >
              github.com/rasika-tech08 ↗
            </a>
          </p>

          <p>
            <strong>LinkedIn</strong><br />
            <a
              href="https://www.linkedin.com/in/rasika-s-9085a541a/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
