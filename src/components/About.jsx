import './About.css'

const About = () => {
    return (
        <section className="about section reveal" id="about">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <h3>Discipline. Growth. Implementation.</h3>
                        <p>
                        I’m Vansh Jain, a passionate and results-driven Full-Stack Web Developer with a strong focus on building scalable and user-centric web applications. I specialize in modern web technologies and enjoy creating seamless digital experiences that combine clean design with efficient performance.
                        </p>
                        {/* <p>
                            My philosophy centers on <strong>discipline, continuous improvement, and compounding skills</strong>. I thrive in environments that challenge my technical strength and reward a growth-oriented mindset.
                        </p> */}
                        <div className="education-card">
                            <h4>Education</h4>
                            <p>Bachelor of Technology (IT)</p>
                            <span>Government College of Engineering, Amravati • Final Year</span>
                        </div>
                        <p className="career-focus">
                            <strong>Career Focus:</strong> I am actively seeking high-performance backend roles where I can contribute to building scalable, secure systems and real-world applications.
                        </p>
                    </div>
                    <div className="about-stats">
                        <div className="stat-item">
                            <div className="stat-info">
                                <span>Frontend Development</span>
                                <span>85%</span>
                            </div>
                            <div className="stat-bar"><div className="bar-fill" style={{ width: '85%' }}></div></div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-info">
                                <span>Backend Systems</span>
                                <span>90%</span>
                            </div>
                            <div className="stat-bar"><div className="bar-fill" style={{ width: '90%' }}></div></div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-info">
                                <span>Database Management</span>
                                <span>80%</span>
                            </div>
                            <div className="stat-bar"><div className="bar-fill" style={{ width: '80%' }}></div></div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-info">
                                <span>Problem Solving (DSA)</span>
                                <span>85%</span>
                            </div>
                            <div className="stat-bar"><div className="bar-fill" style={{ width: '85%' }}></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
