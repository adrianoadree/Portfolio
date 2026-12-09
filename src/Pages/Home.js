import '../custom.css';
import ContactMe from '../Components/ContactMe';
import Greetings from '../Components/Greetings';
import AboutMe from '../Components/AboutMe';
import Skills from '../Components/Skills';
import Footer from '../Components/Footer';
import { motion } from "framer-motion";
import artBlade from '../Assets/art-blade.jpg'
import projectBlade from '../Assets/projects-blade.jpg'


function Home() {


    return (
        <>
            <title>Adrian Adriano | Website Specialist & Web Developer</title>
            <meta name="description" content="Explore Adrian Adriano's portfolio. A Website Specialist experienced in WordPress, October CMS, responsive web design, website management, and SEO." />
            <Greetings />
            <AboutMe />
            <Skills />
            <div className='row py-5' style={{
                height: 'auto', backgroundColor: '#0F0E0E'
            }}>
                <div className='col-lg-7 p-5 justify-contents-center'>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            visible: { opacity: 1, scale: 1 },
                            hidden: { opacity: 0, scale: 0 }
                        }}>
                        <h2 className='text-center fontTitle' style={{ fontSize: "10em", color: "#F5DEB3 " }}>Projects</h2>
                        <p className="fontRaleway aboutme-component" style={{ fontSize: "2em", color: "#948979", textAlign: 'justify' }}>
                            A showcase of my personal and academic projects, highlighting my creativity, technical skills, and passion for building functional and engaging digital experiences.                                                           </p>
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
                <div className='col-lg-5  text-center' style={{
                    backgroundImage: `url(${projectBlade})`, backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            visible: { opacity: 1, scale: 1 },
                            hidden: { opacity: 0, scale: 0 }
                        }}>

                    </motion.div>
                </div>

            </div>
            <div className='row py-5' style={{
                height: 'auto', backgroundColor: '#0F0E0E'
            }}>

                <div className='col-lg-5  text-center' style={{
                    backgroundImage: `url(${artBlade})`, backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            visible: { opacity: 1, scale: 1 },
                            hidden: { opacity: 0, scale: 0 }
                        }}>

                    </motion.div>
                </div>
                <div className='col-lg-7 p-5 justify-contents-center'>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        variants={{
                            visible: { opacity: 1, scale: 1 },
                            hidden: { opacity: 0, scale: 0 }
                        }}>
                        <h2 className='text-center fontTitle' style={{ fontSize: "10em", color: "#F5DEB3 " }}>Arts</h2>
                        <p className="fontRaleway aboutme-component" style={{ fontSize: "2em", color: "#948979", textAlign: 'justify' }}>
                            A collection of my digital artworks, exploring creativity, visual storytelling, and different artistic styles through digital illustration and experimentation.                        </p>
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

            <ContactMe />
            <Footer />



        </>

    );
}
export default Home;
