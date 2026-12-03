
// Product information
const products = [
    { id: "fc-1888", name: "flux capacitor" },
    { id: "fc-2050", name: "power laces" },
    { id: "fs-1987", name: "time circuits" },
    { id: "ac-2000", name: "low voltage reactor" },
    { id: "jj-1969", name: "warp equalizer" }
];

// Get submitted information from the URL
const params = new URLSearchParams(window.location.search);

// Retrieve form values
const productId = params.get("productName");
const rating = params.get("rating");
const installationDate = params.get("installationDate");
const features = params.getAll("features");
const writtenReview = params.get("writtenReview");
const userName = params.get("userName");

// Find the selected product
const selectedProduct = products.find(
    (product) => product.id === productId
);

// Check that the required information was submitted
const validSubmission =
    selectedProduct &&
    ["1", "2", "3", "4", "5"].includes(rating) &&
    installationDate;

// Review details section
const reviewDetails = document.querySelector("#reviewDetails");
const reviewCountDisplay = document.querySelector("#reviewCount");

if (validSubmission) {

    // Get the existing review count
    let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

    // Increase the count by one
    reviewCount++;

    // Save the updated count
    localStorage.setItem("reviewCount", reviewCount);

    // Display review count
    reviewCountDisplay.textContent = reviewCount;

    // Create a safe paragraph for each detail
    function addDetail(label, value) {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;
        paragraph.appendChild(strong);
        paragraph.appendChild(document.createTextNode(value));

        reviewDetails.appendChild(paragraph);
    }

    // Display submitted information
    addDetail("Product", selectedProduct.name);
    addDetail("Overall Rating", `${rating} out of 5`);
    addDetail("Installation Date", installationDate);
    addDetail(
        "Useful Features",
        features.length > 0 ? features.join(", ") : "None selected"
    );
    addDetail(
        "Written Review",
        writtenReview || "No written review provided"
    );
    addDetail("Your Name", userName || "Not provided");

} else {

    // Do not count an invalid or direct page visit
    reviewDetails.textContent =
        "No valid review was submitted. Please complete the review form first.";

    reviewCountDisplay.textContent =
        localStorage.getItem("reviewCount") || "0";
}

// Footer: Current Year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Footer: Last Modified
document.querySelector("#lastModified").textContent =
    document.lastModified;
