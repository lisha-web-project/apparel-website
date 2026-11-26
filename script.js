// Select menu button and navigation
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");

// Add click event
menuToggle.addEventListener("click", function() {

    mainNav.classList.toggle("active");

    const isOpen = mainNav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});
/* Week 3: Category Filtering */

// Select filter buttons and product cards
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

// Add click event to each filter button
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class and update accessibility
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed","false");
        });

        // Add active class to clicked button
        button.classList.add("active");
        button.setAttribute("aria-pressed","true");

        // Get selected category
        const selectedCategory = button.getAttribute("data-filter");

        // Filter product cards
        productCards.forEach(function(card) {

            const cardCategory = card.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});
/* Week 5: Explore Collection Navigation */

const exploreButton = document.getElementById("explore-btn");

exploreButton.addEventListener("click", function() {

    location.hash = "collection";

});
/* Week 5: SPA Client-Side Routing */

// Select all route sections
const errorMessage = document.getElementById("error-message");

// Select navigation links
const navLinks = document.querySelectorAll("#main-nav a[data-page]");

// Function to display the selected page
function showPage(pageName) {
    if (!pageFound) {
    pageName = "home";

    routePages.forEach(function(page) {
        page.classList.toggle(
            "active",
            page.getAttribute("data-page") === "home"
        );
    });
}

    let pageFound = false;

    // Show the selected section and hide others
    routePages.forEach(function(page) {

        const isActive = page.getAttribute("data-page") === pageName;

        page.classList.toggle("active", isActive);

        if (isActive) {
            pageFound = true;
        }

    });

    // Handle invalid routes
    if (!pageFound) {
        pageName = "home";

        routePages.forEach(function(page) {
            page.classList.toggle(
                "active",
                page.getAttribute("data-page") === "home"
            );
        });
    }
    // Display error message for invalid routes
errorMessage.hidden = pageFound;

    // Update active navigation link
    navLinks.forEach(function(link) {

        const isActive = link.getAttribute("data-page") === pageName;

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

// Handle navigation clicks
navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const pageName = link.getAttribute("data-page");

        if (location.hash === "#" + pageName) {
            showPage(pageName);
        } else {
            location.hash = pageName;
        }

        // Close mobile navigation
        mainNav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Handle URL changes and browser Back/Forward buttons
window.addEventListener("hashchange", function() {

    const pageName = location.hash.substring(1);

    showPage(pageName);

});

// Load the initial page
if (!location.hash) {
    history.replaceState(null, "", "#home");
}

showPage(location.hash.substring(1));
