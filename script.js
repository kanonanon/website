let atTop = false;

function toggleScroll() {
    if (!atTop) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
        document.getElementById("scrollBtn").innerText = "⬇";
        atTop = true;
    } else {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: "smooth"
        });
        document.getElementById("scrollBtn").innerText = "⬆";
        atTop = false;
    }
}