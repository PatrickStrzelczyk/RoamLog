
// RoamLog - Screen Navigation

const navItems = document.querySelectorAll(".nav-item");

const screens = {
    home: document.getElementById("home-screen"),
    memories: document.getElementById("memories-screen"),
    saved: document.getElementById("saved-screen"),
    profile: document.getElementById("profile-screen"),
    add: document.getElementById("add-screen")
};

// Display the selected screen
function showScreen(screenName) {

    // Hide every screen
    Object.values(screens).forEach((screen) => {
        screen.hidden = true;
        screen.classList.remove("active-screen");
    });

    // Display the selected screen
    const selectedScreen = screens[screenName];

    if (selectedScreen) {
        selectedScreen.hidden = false;
        selectedScreen.classList.add("active-screen");
    }

    // Update navigation highlighting
    navItems.forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");

        if (item.dataset.screen === screenName) {
            item.classList.add("active");
            item.setAttribute("aria-current", "page");
        }
    });

    console.log("RoamLog screen:", screenName);
}

// Connect navigation buttons
navItems.forEach((item) => {
    item.addEventListener("click", (event) => {
        event.preventDefault();
        showScreen(item.dataset.screen);
    });
});

// Home screen buttons
document.getElementById("home-add-button").addEventListener("click", () => {
    showScreen("add");
});

document.getElementById("see-all-button").addEventListener("click", () => {
    showScreen("memories");
});
