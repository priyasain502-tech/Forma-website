function toggleMenu(){

    document.getElementById("menu").classList.toggle("show");

}


let counters = document.querySelectorAll(".counter");

counters.forEach((counter) => {

    let count = 0;
    let target = Number(counter.dataset.target);

    // Har counter ka alag increment
    let increment = target / 100;

    let timer = setInterval(() => {

        count += increment;
        counter.innerHTML = Math.floor(count);

        if (count >= target) {
            clearInterval(timer);
            counter.innerHTML = target;
        }

    });

    

});