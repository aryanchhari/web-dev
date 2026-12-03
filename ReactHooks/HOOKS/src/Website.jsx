import React from 'react';
import './Website.css';

function Website() {
    return (
        <div className="website" id="home">
            <nav className="Nav">
                <h1 className="brand">
                    <span className="red">A</span>ryan <span className="red">C</span>hhari
                </h1>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#projects">Projects</a>
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            <section className="hero">
                <div className="hero-text">
                    <h1>Hello,</h1>
                    <h1>My Name is</h1>
                    <h1 className="red">Aryan Chhari</h1>
                    <a href="#projects" className="portfolio-btn">Portfolio</a>
                </div>
            </section>
        </div>
    );
}

export default Website;
