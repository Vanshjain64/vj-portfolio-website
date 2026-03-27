import { useState } from 'react'
import './Contact.css'

const Contact = () => {
    const [status, setStatus] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setStatus('sending')

        const formData = new FormData(e.target)
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            const result = await response.json()

            if (response.ok) {
                setStatus('success')
                e.target.reset()
            } else {
                setStatus('error')
                console.error('Submission error:', result.error)
            }
        } catch (error) {
            setStatus('error')
            console.error('Fetch error:', error)
        } finally {
            setIsSubmitting(false)
            // Clear status after 5 seconds
            setTimeout(() => setStatus(''), 5000)
        }
    }

    return (
        <section className="contact section reveal" id="contact">
            <div className="container">
                <h2 className="section-title" data-text="CONTACT">Get In Touch</h2>
                <div className="contact-content">

                    {/* ── Info Side ── */}
                    <div className="contact-info">
                        <span className="contact-label">✦ Let's Connect</span>
                        <h3>Let's build something scalable.</h3>
                        <p>
                            I am actively looking for opportunities to contribute to high-performance
                            systems and real-world applications. Drop me a message below!
                        </p>

                        <div className="info-item">
                            <div className="info-icon">📧</div>
                            <div className="info-item-text">
                                <span className="info-item-label">Email</span>
                                <span className="info-item-value">
                                    <a href="mailto:vanshjain9096@gmail.com">vanshjain9096@gmail.com</a>
                                </span>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">💼</div>
                            <div className="info-item-text">
                                <span className="info-item-label">LinkedIn</span>
                                <span className="info-item-value">
                                    <a href="https://www.linkedin.com/in/vansh-jain-310566259" target="_blank" rel="noopener noreferrer">
                                        vansh-jain-310566259
                                    </a>
                                </span>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="info-icon">📍</div>
                            <div className="info-item-text">
                                <span className="info-item-label">Location</span>
                                <span className="info-item-value">Amravati, Maharashtra, India</span>
                            </div>
                        </div>
                    </div>

                    {/* ── Form ── */}
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Your Name</label>
                            <input type="text" name="name" placeholder="John Doe" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Your Email</label>
                            <input type="email" name="email" placeholder="john@example.com" required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Message</label>
                            <textarea name="message" placeholder="Tell me about the project..." rows="5" required></textarea>
                        </div>
                        
                        <button type="submit" className={`form-submit ${isSubmitting ? 'submitting' : ''}`} disabled={isSubmitting}>
                            {isSubmitting ? 'Sending...' : 'Send Message →'}
                        </button>

                        {status === 'success' && (
                            <div className="form-status success">
                                Message sent successfully! I'll get back to you soon.
                            </div>
                        )}

                        {status === 'error' && (
                            <div className="form-status error">
                                Failed to send message. Please try again later.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
