document.addEventListener("DOMContentLoaded", function () {
    const accordionButton = document.querySelector('.accordion-toggle');
    const accordionContent = document.querySelector('.accordion-content');

    if (accordionButton) {
        accordionButton.addEventListener('click', function () {
            this.classList.toggle('active');

            if (accordionContent.style.maxHeight) {
                accordionContent.style.maxHeight = null;
            } else {
                accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
            }
        });
    }
});