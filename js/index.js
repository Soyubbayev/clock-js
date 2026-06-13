const clock = document.getElementById("clock");
let body = document.getElementById("body")

body.style.backgroundColor = "black"
body.style.display = "flex"
body.style.alignItems = "center"
body.style.justifyContent = "center"
body.style.width = '100%'
body.style.height = '80vh'

clock.style.color = "lime";
clock.style.fontSize = "100px";
clock.style.fontFamily = "monospace";
clock.style.textShadow = `0 0 10px lime,`;

function showTime() {
    let now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    clock.textContent = h + ":" + m + ":" + s;
}
setInterval(showTime, 1000);