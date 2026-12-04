import { Link, Routes, Route } from 'react-router-dom';
import './Website.css';

function Home() {
    return (
        <section className="hero">
            <div className="hero-text">
                <h1>Hello,</h1>
                <h1>My Name is</h1>
                <h1 className="red">Aryan Chhari</h1>
                <Link to="/projects" className="portfolio-btn">Portfolio</Link>
            </div>
        </section>
    );
}

function Services() {
    return (
        <section className="website-page">
            <h1>My Services</h1>
            <p>Coming soon</p>
        </section>
    );
}

function Projects() {
    return (
        <section className="website-page">
            <h1>My Projects</h1>
            <p>Coming soon</p>
        </section>
    );
}

function About() {
    return (
        <section className="website-page">
            <h1>About Me</h1>
            <p>My name is Aryan Chhari.</p>
        </section>
    );
}

function Contact() {
    return (
        <section className="website-page">
            <h1>Contact Me</h1>
            <p>Coming soon</p>
        </section>
    );
}

function Website() {
    return (
        <div className="website" id="home">
            <nav className="Nav">
                <h1 className="brand">
                    <span className="red">A</span>ryan <span className="red">C</span>hhari
                </h1>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/projects">Projects</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </div>
    );
}

export default Website;

// Node mod - contains all the dependenced and packages requierd for the project or installed here
//My app - Entire react appliation 
// Public - Stores Static files like images, index.html and favicon icons,
// Src - Stores all the soruce code of the project like compenenets,
// Packake.json conatain all the depecndencies like react and react router and react dom

