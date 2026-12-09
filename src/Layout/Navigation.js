
import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import AALogo from '../Assets/AA-white.png';

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const scrollToContact = () => {
        const element = document.getElementById("contact-me");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            <nav className="navstyle">

                <button
                    className="hamburger"
                    onClick={toggleMenu}
                >
                    ☰
                </button>

                <div className="nav-logo">
                    <NavLink className="text-link" to="/">
                        <img
                            className="dropshadow-hover"
                            src={AALogo}
                            style={{ height: '4em' }}
                            alt="Adrian Adriano"
                        />
                    </NavLink>
                </div>

                <div className="text-link-container nav-bar-right">

                    <NavLink
                        to="/about-me"
                        className={({ isActive }) =>
                            isActive ? "text-link active-link" : "text-link"
                        }
                    >
                        About Me
                    </NavLink>

                    <NavLink
                        to="/projects"
                        className={({ isActive }) =>
                            isActive ? "text-link active-link" : "text-link"
                        }
                    >
                        Projects
                    </NavLink>

                    <NavLink
                        to="/arts"
                        className={({ isActive }) =>
                            isActive ? "text-link active-link" : "text-link"
                        }
                    >
                        Arts
                    </NavLink>

                    <NavLink
                        to="/#contact-me"
                        onClick={scrollToContact}
                        className="contact-link"
                    >
                        Contact Me
                    </NavLink>

                </div>

                <div className={`nav-links-mobile ${isOpen ? "open" : ""}`}>
                    <NavLink to="/about-me" className="text-link" onClick={() => setIsOpen(false)}>
                        About Me
                    </NavLink>

                    <NavLink to="/projects" className="text-link" onClick={() => setIsOpen(false)}>
                        Projects
                    </NavLink>

                    <NavLink to="/arts" className="text-link" onClick={() => setIsOpen(false)}>
                        Arts
                    </NavLink>

                    <NavLink
                        to="/#contact-me"
                        onClick={() => {
                            setIsOpen(false);
                            scrollToContact();
                        }}
                    >
                        Contact Me
                    </NavLink>
                </div>

            </nav>

            <Outlet />
        </>
    );
};

export default Navigation;
