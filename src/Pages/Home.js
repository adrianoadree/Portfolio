import '../custom.css';
import ContactMe from '../Components/ContactMe';
import Greetings from '../Components/Greetings';
import AboutMe from '../Components/AboutMe';
import Skills from '../Components/Skills';
import Footer from '../Components/Footer';
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import artBlade from '../Assets/art-blade.jpg'
import projectBlade from '../Assets/projects-blade.jpg'


function Home() {

    const projectsRef = useRef(null);
    const artsRef = useRef(null);

    const { scrollYProgress: projectsProgress } = useScroll({
        target: projectsRef,
        offset: ["start end", "end start"]
    });

    const { scrollYProgress: artsProgress } = useScroll({
        target: artsRef,
        offset: ["start end", "end start"]
    });

    const projectsY = useTransform(projectsProgress, [0, 1], ["-15%", "15%"]);
    const artsY = useTransform(artsProgress, [0, 1], ["-15%", "15%"]);

    return (
        <>
            <title>Adrian Adriano | Website Specialist & Web Developer</title>
            <meta name="description" content="Explore Adrian Adriano's portfolio. A Website Specialist experienced in WordPress, October CMS, responsive web design, website management, and SEO." />
            <Greetings />
            <AboutMe />
            <Skills />



            {/* PROJECTS SECTION */}
            <div ref={projectsRef} className='row py-5 overflow-hidden' style={{
                height: 'auto',
                backgroundColor: '#0F0E0E'
            }}>

                <div className='col-lg-6 p-5 justify-contents-center'>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            visible: { opacity: 1, scale: 1 },
                            hidden: { opacity: 0, scale: 0 }
                        }}
                    >
                        <h2 className='text-center fontTitle'
                            style={{ fontSize: "10em", color: "#F5DEB3" }}>
                            Projects
                        </h2>

                        <p className="fontRaleway aboutme-component py-5"
                            style={{ fontSize: "2em", color: "#948979", textAlign: 'justify' }}>
                            Explore a collection of my personal and academic projects showcasing my experience in web development, front-end technologies, and digital design. Featuring responsive websites, web applications, and creative experiments, each project highlights my technical skills, problem-solving abilities, and passion for building functional, user-friendly, and engaging digital experiences.Explore a collection of my personal and academic projects showcasing my experience in web development, front-end technologies, and digital design. Featuring responsive websites, web applications, and creative experiments, each project highlights my technical skills, problem-solving abilities, and passion for building functional, user-friendly, and engaging digital experiences.
                        </p>

                        <a href='/projects'>
                            <button
                                className='view-button dropshadow-hover fontRaleway px-5 py-3'
                                style={{ width: '100%' }}
                            >
                                View Collection
                            </button>
                        </a>
                    </motion.div>
                </div>

                {/* PROJECTS PARALLAX IMAGE */}
                <div className='col-lg-6 position-relative overflow-hidden'
                    style={{ minHeight: '500px' }}>

                    <motion.div
                        style={{
                            position: 'absolute',
                            top: '-15%',
                            left: 0,
                            width: '100%',
                            height: '130%',
                            backgroundImage: `url(${projectBlade})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            y: projectsY
                        }}
                    />
                </div>

            </div>


            {/* ARTS SECTION */}
            <div ref={artsRef} className='row py-5 overflow-hidden' style={{
                height: 'auto',
                backgroundColor: '#0F0E0E'
            }}>

                {/* ARTS PARALLAX IMAGE */}
                <div className='col-lg-6 position-relative overflow-hidden'
                    style={{ minHeight: '500px' }}>

                    <motion.div
                        style={{
                            position: 'absolute',
                            top: '-15%',
                            left: 0,
                            width: '100%',
                            height: '130%',
                            backgroundImage: `url(${artBlade})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            y: artsY
                        }}
                    />
                </div>

                <div className='col-lg-6 p-5 justify-contents-center'>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            visible: { opacity: 1, scale: 1 },
                            hidden: { opacity: 0, scale: 0 }
                        }}
                    >
                        <h2 className='text-center fontTitle'
                            style={{ fontSize: "10em", color: "#F5DEB3" }}>
                            Arts
                        </h2>

                        <p className="fontRaleway aboutme-component py-5"
                            style={{ fontSize: "2em", color: "#948979", textAlign: 'justify' }}>
                            Explore my digital art portfolio featuring original artworks created using Adobe Photoshop and Illustrator. This collection showcases my creativity, digital illustration skills, graphic design experiments, and visual storytelling through different artistic styles. From creative compositions to detailed digital artwork, each piece reflects my passion for visual design, color, composition, and artistic expression.Explore my digital art portfolio featuring original artworks created using Adobe Photoshop and Illustrator. This collection showcases my creativity, digital illustration skills, graphic design experiments, and visual storytelling through different artistic styles. From creative compositions to detailed digital artwork, each piece reflects my passion for visual design, color, composition, and artistic expression.
                        </p>

                        <a href='/arts'>
                            <button
                                className='view-button dropshadow-hover fontRaleway px-5 py-3'
                                style={{ width: '100%' }}
                            >
                                View Collection
                            </button>
                        </a>
                    </motion.div>
                </div>

            </div>

            <div id="contact-me">
                <ContactMe />
            </div>
            <Footer />



        </>

    );
}
export default Home;
