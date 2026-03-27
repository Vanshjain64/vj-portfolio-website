import './Services.css'

const Services = () => {
    const services = [
        {
            title: 'Full Stack Web Development',
            description: 'Designing and developing complete, scalable, and secure web applications using the MERN stack. From frontend UI to backend API architecture and database design.',
            icon: '🚀',
            tags: ['MERN Stack', 'REST APIs', 'Database Design', 'JWT Auth', 'Cloud Deploy']
        }
    ]

    return (
        <section className="services section reveal" id="services">
            <div className="container">
                <h2 className="section-title" data-text="SERVICES">Services</h2>
                <div className="services-container">
                    {services.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                            <div className="service-tags">
                                {service.tags.map((tag, i) => (
                                    <span className="service-tag" key={i}>
                                        <span className="service-tag-dot" />
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services
