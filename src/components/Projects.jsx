import './Projects.css'
import medicalImage from '../assets/medical-system.png'
import hirehubImage from '../assets/hirehub.png'
import bloggingImage from '../assets/blogging.png'
import gymImage from '../assets/gym.png'

const Projects = () => {
    const projects = [
        {
            title: 'HireHub',
            subtitle: 'Full Stack Job Portal',
            description: 'Scalable MERN job portal connecting recruiters and job seekers with JWT auth, role-based access, and ATS-powered resume scoring.',
            tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
            features: ['ATS Resume Score', 'Recruiter Dashboard', 'Nodemailer'],
            link: 'https://hire-hub-job-portal-three.vercel.app/',
            image: hirehubImage
        },
        {
            title: 'AI Medical System',
            subtitle: 'Recommendation System',
            description: 'AI-powered web app predicting diseases from symptoms with personalized medical advice, medication tracking, and secure authentication.',
            tech: ['Flask', 'Scikit-learn', 'MySQL', 'Bootstrap'],
            features: ['ML Prediction', 'History Tracking', 'Auth System'],
            link: '#',
            image: medicalImage
        },
        {
            title: 'AI Blogging Platform',
            subtitle: 'Content Generation',
            description: 'MERN blogging site with Gemini API integration for AI-powered content generation, smart search, and multi-role admin system.',
            tech: ['MERN Stack', 'Gemini API', 'JWT', 'REST'],
            features: ['AI Blog Drafting', 'Search & Filter', 'Admin/User Roles'],
            link: '#',
            image: bloggingImage
        },
        {
            title: 'Iron Forge Gym',
            subtitle: 'Fitness Website',
            description: 'High-energy, responsive gym website for Iron Forge Fitness featuring membership plans, trainer profiles, smooth animations, and a bold modern UI.',
            tech: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
            features: ['Membership Plans', 'Trainer Profiles', 'Smooth Animations'],
            link: 'https://vanshjain64.github.io/Iron-forgeegymm-website/',
            image: gymImage
        }
    ]

    return (
        <section className="projects section reveal" id="projects">
            <div className="container">
                <h2 className="section-title" data-text="WORK">Notable Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div
                            className="project-card reveal"
                            key={index}
                            data-number={`0${index + 1}`}
                            style={{ transitionDelay: `${index * 0.1}s` }}
                        >
                            <div className="project-image">
                                {project.image ? (
                                    <img src={project.image} alt={project.title} className="project-img" />
                                ) : (
                                    <div className="project-img-placeholder"></div>
                                )}
                                <div className="project-overlay">
                                    <a href={project.link} className="btn-view">View Project →</a>
                                </div>
                            </div>
                            <div className="project-info">
                                <span className="project-subtitle">{project.subtitle}</span>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((t, i) => <span key={i}>{t}</span>)}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
