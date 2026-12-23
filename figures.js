const viewer = document.querySelector("dialog");
const title = viewer.querySelector("p");
const view = document.getElementById("figure-view");
const zoom = viewer.querySelector("[aria-controls]");

if (viewer.showModal) {
    const image = new Image();
    view.append(image);

    function setZoom(enlarged) {
        view.classList.toggle("enlarged", enlarged);
        zoom.textContent = enlarged ? "Fit to window" : "Zoom in";
        view.scrollTo(0, 0);
    }

    zoom.addEventListener("click", () => setZoom(!view.classList.contains("enlarged")));
    image.addEventListener("click", (event) => {
        const x = event.offsetX / image.width;
        const y = event.offsetY / image.height;
        zoom.click();
        view.scrollTo(x * image.width - view.clientWidth / 2, y * image.height - view.clientHeight / 2);
    });

    for (const link of document.querySelectorAll(".figure")) {
        link.setAttribute("aria-haspopup", "dialog");
        link.addEventListener("click", (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            title.textContent = link.closest("article").querySelector("h3").textContent;
            image.alt = link.querySelector("img").alt;
            image.src = link.href;
            setZoom(false);
            viewer.showModal();
        });
    }

    viewer.addEventListener("click", (event) => {
        if (event.target === viewer) viewer.close();
    });
}
