function ConditionalRendering() {
    const userpresewnt = false;
    let message;

    if (userpresewnt) {
        message = <h1>Welcome back, User!</h1>;
    } else {
        message = <h1>Please log in.</h1>;
    }

    return (
        <div>
            {message}
        </div>
    );
}

export default ConditionalRendering;