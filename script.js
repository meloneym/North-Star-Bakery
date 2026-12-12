const bakeryItems = [
    "Artisan Bread",
    "Cookies",
    "Pastries",
    "Custom Cakes",
    "Seasonal Desserts"
];

const bakeryInfo = {
    name: "North Star Bakery",
    location: "Hometown USA"
};

function saveFavoriteItem() {
    const selectedItem =
        document.getElementById("favoriteItem").value;

    if (selectedItem === "") {
        document.getElementById("favoriteMessage").textContent =
            "Please select a bakery item.";
        return;
    }

    localStorage.setItem("favoriteItem", selectedItem);

    document.getElementById("favoriteMessage").textContent =
        "Your favorite item has been saved: " + selectedItem;
}

window.onload = function () {

    const savedItem =
        localStorage.getItem("favoriteItem");

    if (
        savedItem &&
        document.getElementById("favoriteItem")
    ) {

        document.getElementById("favoriteItem").value =
            savedItem;

        document.getElementById("favoriteMessage").textContent =
            "Welcome back! Your favorite item is: " + savedItem;
    }
};

