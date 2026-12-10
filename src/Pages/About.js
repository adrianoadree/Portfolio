
import { motion } from "framer-motion";
import Footer from '../Components/Footer';
import ContactMe from "../Components/ContactMe";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";
import hero from '../Assets/aboutpage-heroimage.png';

const About = () => {

    const animationProps = {
        initial: { opacity: 0, scale: 0 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 0.5 }
    };

    const headingStyle = {
        fontSize: 'clamp(1.8em, 3vw, 2.5em)',
        color: 'wheat',
        textAlign: 'justify'
    };

    const paragraphStyle = {
        marginTop: '1em',
        fontSize: 'clamp(1.1em, 2vw, 2em)',
        color: '#948979',
        textAlign: 'justify'
    };

    return (
        <>
            <title>About Adrian Adriano | Website Specialist & WordPress Developer</title>
            <meta
                name="description"
                content="Learn more about Adrian Adriano, a Website Specialist and WordPress Developer specializing in WordPress, October CMS, responsive web design, website management, and SEO since 2024."
            />

            {/* HERO SECTION */}
            <div
                className='row px-3 px-md-5 d-flex flex-column'
                style={{
                    minHeight: '100vh',
                    backgroundColor: '#1d1d1dff'
                }}
            >


                <div className="row mt-auto align-items-end">

                    {/* HERO IMAGE */}
                    <div
                        className="col-lg-5 d-flex justify-content-center align-items-end"
                        style={{ marginTop: '-2em' }}
                    >
                        <img
                            src={hero}
                            alt="Adrian Adriano - Website Specialist and WordPress Developer"
                            style={{
                                maxWidth: '100%',
                                height: 'auto',
                                maxHeight: '90vh',
                                objectFit: 'contain',
                                objectPosition: 'bottom',
                                display: 'block'
                            }}
                        />
                    </div>

                    {/* CONTACT INFORMATION */}
                    <div className="col-lg-7 my-auto pb-4 pb-lg-5 fontRaleway">
                        <div
                            className="aboutme px-3 px-md-4"
                            style={{ width: 'auto' }}
                        >

                            <p
                                className='fade-text text-center fontTitle px-2 px-md-5 pt-5 mx-auto'
                                style={{
                                    fontSize: 'clamp(20rem, 10vw, 10em)',
                                    color: 'wheat',
                                }}
                            >
                                Adrian
                            </p>
                            <hr style={{
                                border: 'solid 3px #948979'
                            }} />


                            <div className="aboutme-contact">

                                <h3>
                                    <a
                                        href="mailto:adrianoadriannn@gmail.com"
                                        style={{
                                            marginTop: '.3em',
                                            fontSize: '.7em',
                                            color: '#948979',
                                            textDecoration: 'none',
                                            display: 'inline-flex',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <FontAwesomeIcon
                                            icon={faEnvelope}
                                            style={{
                                                fontSize: '1.8em',
                                                marginRight: '8px'
                                            }}
                                        />
                                        adrianoadriannn@gmail.com
                                    </a>
                                </h3>

                                <h3>
                                    <a
                                        className='text-link'
                                        href="https://www.linkedin.com/in/adrianoadriannn/"
                                        target='_blank'
                                        rel="noreferrer"
                                        style={{
                                            marginTop: '.3em',
                                            fontSize: '.7em',
                                            color: '#948979',
                                            textDecoration: 'none',
                                            display: 'inline-flex',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <FontAwesomeIcon
                                            icon={faLinkedin}
                                            style={{
                                                fontSize: '1.8em',
                                                marginRight: '8px'
                                            }}
                                        />
                                        linkedin.com/in/adrianoadriannn/
                                    </a>
                                </h3>

                                <h3>
                                    <a
                                        href="https://github.com/adrianoadree"
                                        target="_blank"
                                        rel="noreferrer"
                                        style={{
                                            marginTop: '.3em',
                                            fontSize: '.7em',
                                            color: '#948979',
                                            textDecoration: 'none',
                                            display: 'inline-flex',
                                            alignItems: 'center'
                                        }}
                                    >
                                        <FontAwesomeIcon
                                            icon={faGithub}
                                            style={{
                                                fontSize: '1.8em',
                                                marginRight: '8px'
                                            }}
                                        />
                                        github.com/adrianoadree
                                    </a>
                                </h3>

                            </div>
                        </div>
                    </div>
                </div>
            </div>


            {/* ABOUT INTRODUCTION */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h1
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={{
                        fontSize: 'clamp(2.5em, 5vw, 4em)',
                        color: 'wheat',
                        textAlign: 'justify'
                    }}
                    {...animationProps}
                >
                    About Me
                </motion.h1>

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    Website Specialist | WordPress Developer
                </motion.h2>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I'm a Website Specialist and Web Developer who has
                    been working in the web development industry since
                    2024. I specialize in building, maintaining, and
                    optimizing websites using WordPress and October CMS,
                    with a focus on responsive design, functionality,
                    usability, and search engine optimization.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    My experience includes website development, CMS
                    management, website migrations, content publishing,
                    and on-page and technical SEO. I collaborate with
                    cross-functional teams to deliver reliable website
                    solutions, maintain digital content, troubleshoot
                    technical issues, and improve overall website usability.
                </motion.p>

            </section>


            {/* PROFESSIONAL BACKGROUND */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    My Professional Background
                </motion.h2>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I graduated with a Bachelor of Science in Information
                    Technology from Ateneo de Naga University in 2023.
                    My academic background provided me with a foundation
                    in programming, web technologies, database management,
                    and software development.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    Since entering the professional web development
                    industry in 2024, I've gained hands-on experience
                    working with website content management systems,
                    supporting digital platforms, and collaborating
                    with teams handling website development and
                    online marketing.
                </motion.p>

            </section>


            {/* TECHNICAL EXPERTISE */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    Web Development & Technical Expertise
                </motion.h2>

                <motion.div
                    className="px-3 px-md-5 page-description"
                    style={{
                        ...paragraphStyle,
                        fontSize: 'clamp(1.1em, 2vw, 1.7em)'
                    }}
                    {...animationProps}
                >

                    <p>
                        <strong>CMS Development:</strong> WordPress,
                        October CMS, and WebManager CMS.
                    </p>

                    <p>
                        <strong>Front-End Development:</strong> HTML5,
                        CSS3, JavaScript, Bootstrap, and React.js.
                    </p>

                    <p>
                        <strong>Website Management:</strong> Website builds,
                        maintenance, migrations, troubleshooting,
                        and content publishing.
                    </p>

                    <p>
                        <strong>SEO & Analytics:</strong> On-page SEO,
                        technical SEO, Google Analytics,
                        Google Search Console, and local SEO.
                    </p>

                    <p>
                        <strong>Design Tools:</strong> Adobe Photoshop,
                        Adobe Illustrator, and Figma.
                    </p>

                    <p>
                        <strong>Technical Support:</strong> DNS management,
                        SSL certificates, Cloudflare configurations,
                        and website quality assurance.
                    </p>

                </motion.div>

            </section>


            {/* SEO AND WEBSITE OPTIMIZATION */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    SEO & Website Optimization
                </motion.h2>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I have practical experience implementing SEO best
                    practices to help websites maintain a strong technical
                    foundation and improve their search engine visibility.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    My work includes optimizing page titles and meta
                    descriptions, improving internal linking, organizing
                    website structures, publishing SEO-friendly content,
                    and configuring analytics and search monitoring tools.
                    I also have experience supporting local SEO initiatives
                    through Google Business Profile and platforms such as
                    BrightLocal and Chatmeter.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I believe that effective SEO starts with a
                    well-structured, accessible, and technically
                    sound website.
                </motion.p>

            </section>


            {/* CREATIVE SIDE */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    My Creative Side
                </motion.h2>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    Beyond web development, I enjoy exploring digital art,
                    visual design, and creative projects. I see creativity
                    as an important part of building engaging digital
                    experiences.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    My interest in design allows me to approach website
                    development with an appreciation for visual hierarchy,
                    typography, layout, and user experience. I enjoy finding
                    the balance between aesthetics and functionality,
                    creating websites that not only work well but also
                    communicate effectively.
                </motion.p>

            </section>


            {/* WORK APPROACH */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    My Approach to Work
                </motion.h2>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I value attention to detail, adaptability, and
                    continuous improvement. I approach every project
                    with a focus on understanding requirements, identifying
                    practical solutions, and delivering work that meets
                    both technical and visual expectations.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I'm comfortable collaborating with different teams,
                    learning new tools, documenting processes, and adapting
                    to changing project requirements. I also believe that
                    clear communication and consistency are essential
                    to delivering reliable results.
                </motion.p>

            </section>


            {/* CONTINUOUS LEARNING */}
            <section
                className='row pt-5 px-3 px-md-5 fontRaleway'
                style={{ backgroundColor: '#0F0E0E' }}
            >

                <motion.h2
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={headingStyle}
                    {...animationProps}
                >
                    Always Learning & Growing
                </motion.h2>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    Technology and web development are constantly evolving,
                    and I believe staying curious is essential to growing
                    as a developer.
                </motion.p>

                <motion.p
                    className="fontRaleway px-3 px-md-5 page-description"
                    style={paragraphStyle}
                    {...animationProps}
                >
                    I'm continuously strengthening my knowledge of modern
                    front-end technologies, particularly React.js, while
                    expanding my understanding of website optimization,
                    SEO, and web development practices.
                </motion.p>

            </section>


            {/* CONTACT SECTION */}
            <ContactMe />

            {/* FOOTER */}
            <Footer />

        </>
    );

};

export default About;
