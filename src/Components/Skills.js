import ReactJsicon from '../Assets/Skills/reacticon.png'
import HTMLicon from '../Assets/Skills/HTML.png'
import JSicon from '../Assets/Skills/JavaScript.png'
import CSSicon from '../Assets/Skills/CSS.png'
import firebaseicon from '../Assets/Skills/firebase-logo.png'
import salesforceicon from '../Assets/Skills/toppng.com-salesforce-transparent-logo-640x448.png'
import bootstrapicon from '../Assets/Skills/bootstrap-logo-shadow@2x.png'
import fluttericon from '../Assets/Skills/Flutter.png'
import photoshopicon from '../Assets/Skills/Adobe-Photoshop.png'
import illustratoricon from '../Assets/Skills/Adobe-Illustrator.png'
import githubicon from '../Assets/Skills/github-logo.png'
import wordPressicon from '../Assets/Skills/pngfind.com-wordpress-logo-png-2371723.png'
import googleanalyticsicon from '../Assets/Skills/google-analytics.svg'
import googlesearchconsoleicon from '../Assets/Skills/google-search-console.svg'


import { motion } from "framer-motion";
import { useRef, useEffect } from "react";

const Skills = () => {
    const carouselRef = useRef(null);
    const animationRef = useRef(null);
    const pausedRef = useRef(false);

    const skills = [
        { name: "WordPress", icon: wordPressicon, link: "https://wordpress.com/" },
        { name: "React.js", icon: ReactJsicon, link: "https://react.dev/" },
        { name: "Firebase", icon: firebaseicon, link: "https://firebase.google.com/" },
        { name: "Google Analytics", icon: googleanalyticsicon, link: "https://developers.google.com/analytics" },
        { name: "Google Search Console", icon: googlesearchconsoleicon, link: "https://search.google.com/search-console/about" },
        { name: "Bootstrap", icon: bootstrapicon, link: "https://getbootstrap.com/" },
        { name: "HTML5", icon: HTMLicon, link: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
        { name: "CSS3", icon: CSSicon, link: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
        { name: "JavaScript", icon: JSicon, link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
        { name: "Flutter", icon: fluttericon, link: "https://flutter.dev/" },
        { name: "Photoshop", icon: photoshopicon, link: "https://www.adobe.com/products/photoshop.html" },
        { name: "Illustrator", icon: illustratoricon, link: "https://www.adobe.com/products/illustrator.html" },
        { name: "Salesforce", icon: salesforceicon, link: "https://www.salesforce.com/" },
        { name: "GitHub", icon: githubicon, link: "https://github.com/" },
    ];

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        let previousTime = null;
        const speed = 100; // Pixels per second

        const animate = (time) => {
            if (previousTime !== null && !pausedRef.current) {
                const delta = time - previousTime;

                carousel.scrollLeft += (speed * delta) / 1000;

                const loopWidth = carousel.scrollWidth / 2;

                if (carousel.scrollLeft >= loopWidth) {
                    carousel.scrollLeft -= loopWidth;
                }
            }

            previousTime = time;
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationRef.current);
        };
    }, []);

    return (
        <section
            className="skills-component py-5"
            style={{
                backgroundColor: "#1E201E",
                overflow: "hidden",
            }}
        >

            <style>{`

                .skills-main-title {
                    font-size: clamp(3rem, 10vw, 10em);
                    color: #948979;
                    margin-top: .2em;
                }

                .skills-category {
                    color: #948979;
                    font-size: 2em;
                }

                .skills-carousel {
                    display: flex;
                    align-items: center;
                    width: 100%;
                    gap: 65px;
                    overflow-x: auto;
                    overflow-y: hidden;
                    padding: 25px 5px;
                    white-space: nowrap;
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                }

                .skills-carousel::-webkit-scrollbar {
                    display: none;
                }

                .skill-item {
                    flex: 0 0 auto;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    min-width: 100px;
                    text-decoration: none;
                    color: #948979;
                    transition: color .3s ease;
                }

                .skill-item:hover {
                    color: #D8D0C2;
                }

                .skill-icon {
                    height: 90px;
                    width: auto;
                    max-width: 100px;
                    object-fit: contain;
                    filter: drop-shadow(0 3px 5px rgba(0,0,0,.2));
                }

                .skill-item span {
                    font-family: 'Raleway', sans-serif;
                    font-size: .95rem;
                    text-align: center;
                }

                @media (max-width: 768px) {

                    .skills-main-title {
                        font-size: 3.5rem;
                    }

                    .skills-category {
                        font-size: 1.4rem;
                    }

                    .skills-carousel {
                        gap: 40px;
                    }

                    .skill-item {
                        min-width: 80px;
                    }

                    .skill-icon {
                        height: 65px;
                        max-width: 75px;
                    }

                }

            `}</style>

            {/* TITLE */}
            <motion.div
                className="container text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="fontTitle skills-main-title" style={{ color: 'wheat' }}>
                    Techstack
                </h1>
            </motion.div>

            {/* ONE CONTINUOUS CAROUSEL */}
            <div
                className="skills-carousel"
                ref={carouselRef}
                onMouseEnter={() => pausedRef.current = true}
                onMouseLeave={() => pausedRef.current = false}
                onTouchStart={() => pausedRef.current = true}
                onTouchEnd={() => pausedRef.current = false}
            >
                {[...skills, ...skills].map((skill, index) => (
                    <a
                        key={`${skill.name}-${index}`}
                        href={skill.link}
                        target="_blank"
                        rel="noreferrer"
                        className="skill-item"
                        aria-label={skill.name}
                    >
                        <motion.img
                            src={skill.icon}
                            alt={skill.name}
                            className="skill-icon"
                            whileHover={{ scale: 1.15 }}
                            transition={{ duration: 0.2 }}
                        />

                        <span>{skill.name}</span>
                    </a>
                ))}
            </div>

        </section>
    );
};

export default Skills;
