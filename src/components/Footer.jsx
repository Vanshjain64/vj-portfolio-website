import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-logo">VJ<span>.</span></div>

                    <nav className="footer-nav">
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                        <a href="#services">Services</a>
                        <a href="#contact">Contact</a>
                    </nav>

                    <div className="footer-socials">
                        <a
                            href="https://www.linkedin.com/in/vansh-jain-310566259"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-social-link"
                            title="LinkedIn"
                        >
                            in
                        </a>
                        <a
                            href="https://github.com/Vanshjain64"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-social-link"
                            title="GitHub"
                        >
                            ⌥
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 <span>Vansh Jain</span>. All Rights Reserved.</p>
                    <span className="footer-bottom-right">Built with React + Vite ⚡</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
