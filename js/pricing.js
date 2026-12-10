document.addEventListener("DOMContentLoaded", function () {
    const pickupList = document.getElementById("rectanglePickupSizes");
    const deliveryList = document.getElementById("rectangleDeliverySizes");
    for (const [size, details] of Object.entries(rectangleSizes)) {
        const row = document.createElement("li");
        const price = document.createElement("span");
        price.textContent = details.price;
        row.append(`${size} (${details.serves})`, price);
        (details.deliveryOnly ? deliveryList : pickupList).append(row);
    }

    const buttons = Array.from(document.querySelectorAll('.cake-type-button'));
    const panels = Array.from(document.querySelectorAll('.pricing-info'));

    function activatePricingPanel(button) {
        const type = button.getAttribute('data-type');

        buttons.forEach(item => {
            const isActive = item === button;
            item.classList.toggle('active', isActive);
            item.setAttribute('aria-expanded', isActive ? 'true' : 'false');
        });

        panels.forEach(panel => {
            panel.classList.toggle('active', panel.id === type);
        });
    }

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            activatePricingPanel(button);
        });
    });

    if (buttons.length > 0) {
        activatePricingPanel(buttons[0]);
    }
});
