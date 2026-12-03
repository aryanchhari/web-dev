import react from 'react';
import './Website.css';

function Website() {
    return (
        <>
        <Nav className='Nav'>
            <h1>Aryan Chhari</h1>
        </Nav><div className='website'>
                <a>Home</a>
                <a>Services</a>
                <a>Projects</a>
                <a>About</a>
                <a>Contact</a>
            </div>
            </>
    );
}

export default Website;