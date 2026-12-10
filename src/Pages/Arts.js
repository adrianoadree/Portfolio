import { motion, useScroll, useTransform } from "framer-motion";
import Footer from '../Components/Footer';
import art1 from '../Assets/Arts/Aesthetic_Conventionalism1.png'
import art2 from '../Assets/Arts/Aesthetic_Conventionalism2.png'
import art3 from '../Assets/Arts/Aesthetic_Functionalism.png'
import art4 from '../Assets/Arts/Art_as_communication_of_emotion.jpg'
import art5 from '../Assets/Arts/Aesthetic_Hedonism.png'
import vectorart1 from '../Assets/Arts/VectorArt.png'
import vectorart2 from '../Assets/vectorportrait.png'
import businesslogo from '../Assets/Arts/Business_Logo.png'
import act1 from '../Assets/Arts/E11_Adriano.png'
import act3 from '../Assets/Arts/Logo.png'
import act4 from '../Assets/Arts/robredosword.png'
import businesslogo2 from '../Assets/Arts/16-ball sport-nobg.png'
import businesslogo3 from '../Assets/Arts/SIMOAT-logo.jpg'
import businesslogo4 from '../Assets/Arts/ElFuego.png'
import ContactMe from "../Components/ContactMe";
import bg from "../Assets/artpagebanner.jpg"



const Arts = () => {


    const { scrollY } = useScroll();

    const backgroundY = useTransform(
        scrollY,
        [0, 800],
        ['0%', '35%']
    );

    return (
        <>
            <title>Creative Works & Digital Art | Adrian Adriano</title>
            <meta name="description" content="Explore Adrian Adriano's creative work, digital illustrations, and visual experiments showcasing creativity and design beyond web development." />

            <div
                className="row px-3 px-md-5"
                style={{
                    minHeight: '100vh',
                    height: 'auto',
                    position: 'relative',
                    overflow: 'hidden',
                    backgroundColor: '#0F0E0E',
                }}
            >
                {/* PARALLAX BACKGROUND */}
                <motion.div
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        top: '-20%',
                        left: 0,
                        width: '100%',
                        height: '140%',
                        y: backgroundY,
                        backgroundImage: `
                        linear-gradient(
                            to bottom,
                            rgba(29, 29, 29, 0.69) 0%,
                            rgba(15, 14, 14, 0.91) 70%,
                            rgba(15, 14, 14, 0.97) 80%,
                            rgb(15, 14, 14) 100%
                        ),
                        url(${bg})
                    `,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        zIndex: 0,
                        pointerEvents: 'none',
                    }}
                />

                {/* CONTENT */}
                <div
                    className="position-relative w-100"
                    style={{
                        marginTop: '10em',
                        zIndex: 2,
                    }}
                >
                    <h1
                        className="fade-text text-center fontTitle px-2 px-md-5 pt-5 mx-auto"
                        style={{
                            marginTop: '.2em',
                            fontSize: 'clamp(4rem, 10vw, 10em)',
                            color: 'wheat',
                        }}
                    >
                        Arts
                    </h1>

                    <p
                        className="fontRaleway p-3 p-md-5 page-description"
                        style={{
                            marginTop: '1em',
                            fontSize: 'clamp(1.1rem, 2vw, 2em)',
                            color: '#d0c5b0',
                            textAlign: 'justify',
                            lineHeight: 1.7,
                        }}
                    >
                        This gallery features a collection of my digital artworks created using Adobe Photoshop and Illustrator. Each piece represents an opportunity to explore different styles, experiment with colors and compositions, and bring creative ideas to life.
                        <br /><br />
                        I enjoy the process of turning inspiration into visual concepts, whether through photo manipulation, digital illustrations, or graphic design. I'm particularly interested in how colors, typography, shapes, and visual elements work together to communicate ideas and create meaningful compositions.
                        <br /><br />
                        Beyond the finished artwork, each piece reflects my curiosity, creativity, and willingness to explore new techniques. This collection is a glimpse into my creative side and my continuous journey of learning, experimenting, and developing my skills as a digital artist.
                    </p>
                </div>
            </div>

            <>
                <div className='row pt-5 px-5 fontRaleway' style={{ backgroundColor: '#0F0E0E' }}>
                    <div className='col-lg-4'>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={act4} alt="J-Robredo Sword" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={art1} alt="Paris | Vector Art" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2022</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={art2} alt="Aspin-Baybayin | Vector Art" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2022</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={vectorart2} alt="Practice Work | Self Portrait Vector Art" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Practice Work</h5>
                                <p style={{ color: '#948979' }}>2023</p>
                            </div>
                        </motion.div>


                    </div>
                    <div className='col-lg-4'>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={businesslogo2} alt="16-Ball Sport | Business Logo" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Business Logo Design</h5>
                                <p style={{ color: '#948979' }}>2025</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={businesslogo4} alt="ElFuego | Business Logo" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Business Logo Design</h5>
                                <p style={{ color: '#948979' }}>2025</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={businesslogo3} alt="SimOat | Business Logo" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Business Logo Design</h5>
                                <p style={{ color: '#948979' }}>2025</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={businesslogo} alt="Mom's Foodcart | Business Logo" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Business Logo Design</h5>
                                <p style={{ color: '#948979' }}>2024</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={act3} alt="AdNU DCS Logo Concept Design" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>
                    </div>
                    <div className='col-lg-4'>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={act1} alt="Naruto | Pixel Art" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={art3} alt="Ideal Room Design" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={vectorart1} alt="Academic Activity | Self Portait Vector Art" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>
                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={art5} alt="Joffrey Baratheon Vector Art" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>

                        <motion.div className='row py-4 card'
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            transition={{ duration: 0.2 }}
                            variants={{
                                visible: { opacity: 1, scale: 1 },
                                hidden: { opacity: 0, scale: 0 }
                            }}>
                            <img src={art4} alt="The Scream" />
                            <div className="px-5" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                <h5 style={{ color: '#948979' }}>Academic Activity</h5>
                                <p style={{ color: '#948979' }}>Before 2021</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
                <ContactMe />
                <Footer />
            </>
        </>
    )

};

export default Arts;


