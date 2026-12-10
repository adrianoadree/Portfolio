import { motion } from "framer-motion";

const AboutMe = () => {



    return (
        <div className='row' style={{ height: 'auto', backgroundColor: '#0F0E0E' }}>

            <div className='col-lg-5  text-center'>
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    variants={{
                        visible: { opacity: 1, scale: 1 },
                        hidden: { opacity: 0, scale: 0 }
                    }}>
                    <h1 className='fontTitle px-5' style={{ marginTop: '.7em', fontSize: "10em", color: "wheat" }}>
                        About Me
                    </h1>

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

                    <p className="fontRaleway aboutme-component" style={{ fontSize: "2em", color: "#948979", textAlign: 'justify' }}>
                        Hi, I'm Adrian, a Web Designer and Website Specialist with experience in building, maintaining, and optimizing modern, user-friendly websites. I work with technologies such as WordPress, React.js, JavaScript, HTML, and CSS to create responsive and functional digital experiences. My work also involves search engine optimization (SEO), website management, and Google Analytics to support website performance and visibility.
                        <br />
                        <br />
                        Beyond web development, I have a passion for graphic design, digital illustration, and visual storytelling. I enjoy combining technical skills with creative thinking to build websites that balance functionality, usability, and visual appeal.

                    </p>
                    <a href='/about-me'>
                        <button
                            className='view-button dropshadow-hover fontRaleway px-5 py-3'
                            style={{ width: '100%' }}
                        >
                            Learn More
                        </button>
                    </a>
                </motion.div>

            </div>
        </div>
    )

};

export default AboutMe;


