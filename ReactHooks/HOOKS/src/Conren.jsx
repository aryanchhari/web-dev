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

// This component demonstrates conditional rendering in React. It checks if the user is present and displays a welcome message if they are, or prompts them to log in if they are not.