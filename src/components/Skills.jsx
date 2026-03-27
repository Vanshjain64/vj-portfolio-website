import { FaJava, FaDatabase, FaNodeJs, FaReact, FaRobot, FaLightbulb } from 'react-icons/fa';
import { SiMongodb, SiExpress } from 'react-icons/si';
import './Skills.css'

const Skills = () => {
    const skills = [
        { name: 'DSA', category: 'Problem Solving', icon: <FaLightbulb /> },
        { name: 'Core Java', category: 'Backend', icon: <FaJava /> },
        { name: 'SQL', category: 'Database', icon: <FaDatabase /> },
        { name: 'MongoDB', category: 'Database', icon: <SiMongodb /> },
        { name: 'Node.js', category: 'Backend', icon: <FaNodeJs /> },
        { name: 'Express.js', category: 'Backend', icon: <SiExpress /> },
        { name: 'React.js', category: 'Frontend', icon: <FaReact /> },
        { name: 'Prompt Engineering', category: 'AI', icon: <FaRobot /> }
    ]

    return (
        <section className="skills section reveal" id="skills">
            <div className="container">
                <h2 className="section-title" data-text="EXPERTISE">Technical Expertise</h2>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div
                            className="skill-card reveal"
                            key={index}
                            data-category={skill.category}
                            style={{ transitionDelay: `${index * 0.07}s` }}
                        >
                            <div className="skill-card-glow" />
                            <div className="skill-icon">
                                {skill.icon}
                            </div>
                            <h4>{skill.name}</h4>
                            <span>{skill.category}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
