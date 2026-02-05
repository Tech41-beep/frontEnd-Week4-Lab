function Time() {
    const now = new Date();
    return(
        <h2>
            {now.toLocaleTimeString()}
        </h2>
    );
}

export default Time;