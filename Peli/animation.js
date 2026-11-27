let i = 0;
function animoi(){
    i++;
    document.body.style.backgroundPosition = `${i}px 0px`;
};

setInterval(animoi,50);