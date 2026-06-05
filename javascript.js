const canvas = document.getElementById("network");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let dots = [];

for (let i = 0; i < 70; i++) {
    dots.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: Math.random() - 0.5,
        dy: Math.random() - 0.5
    });
}

function animate() {

    ctx.clearRect(0,0,canvas.width,canvas.height);

    /* detect mode */
    let dotColor;
    let lineColor;

    if(document.body.classList.contains("light-mode")){
        dotColor = "#a855f7";          // purple dots
        lineColor = "rgba(168,85,247,0.3)";  // purple lines
    }
    else{
        dotColor = "#4fd1ff";          // blue dots
        lineColor = "rgba(100,200,255,0.2)"; // blue lines
    }

    for(let i=0;i<dots.length;i++){

        let d = dots[i];

        d.x += d.dx;
        d.y += d.dy;

        ctx.beginPath();
        ctx.arc(d.x,d.y,2,0,Math.PI*2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for(let j=i+1;j<dots.length;j++){

            let d2 = dots[j];

            let dist = Math.sqrt(
                (d.x-d2.x)*(d.x-d2.x) +
                (d.y-d2.y)*(d.y-d2.y)
            );

            if(dist < 120){
                ctx.beginPath();
                ctx.moveTo(d.x,d.y);
                ctx.lineTo(d2.x,d2.y);
                ctx.strokeStyle = lineColor;
                ctx.stroke();
            }
        }

        if(d.x < 0 || d.x > canvas.width) d.dx *= -1;
        if(d.y < 0 || d.y > canvas.height) d.dy *= -1;
    }

    requestAnimationFrame(animate);
}

animate();
function toggleMode(){

document.body.classList.toggle("light-mode");

let btn = document.querySelector(".btn2");

if(document.body.classList.contains("light-mode")){
btn.innerHTML="☀️";
}else{
btn.innerHTML="🌙";
}

}
function openModal(title, imgSrc, desc) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalImg").src = imgSrc;
    document.getElementById("modalDesc").textContent = desc;
    document.getElementById("imgModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("imgModal").style.display = "none";
}