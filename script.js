
function updateTimeScape() {
    const now = new Date();
    const hour = now.getHours();

    // Update live clock
    document.getElementById("clock").textContent =
        now.toLocaleTimeString("en-IN", {
            hour12: false
        });

    // Update date
    document.getElementById("date").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    // Choose theme according to local time
    let phase;
    let message;
    let theme;

    if (hour >= 5 && hour < 11) {
        theme = "morning";
        phase = "Morning";
        message = "A fresh beginning. A new world awaits.";
    } 
    else if (hour >= 11 && hour < 16) {
        theme = "afternoon";
        phase = "Afternoon";
        message = "The world is alive with energy.";
    } 
    else if (hour >= 16 && hour < 20) {
        theme = "evening";
        phase = "Evening";
        message = "Watch the world transform with the sunset.";
    } 
    else {
        theme = "night";
        phase = "Night";
        message = "The universe shines in the darkness.";
    }

    // Apply theme to the website
    document.body.className = theme;

    // Update atmosphere text
    document.getElementById("phase").textContent = phase;
    document.getElementById("message").textContent = message;
}

// Run immediately and refresh every second
updateTimeScape();
setInterval(updateTimeScape, 1000);
