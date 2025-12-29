(function () {
    const second = 1000,
          minute = second * 60,
          hour = minute * 60,
          day = hour * 24;

    // Target Date (January 1, 2026)
    let newYear = "Jan 01, 2026 00:00:00";
    const countDown = new Date(newYear).getTime();

    const x = setInterval(function() {    

        const now = new Date().getTime(),
              distance = countDown - now;

       
        document.getElementById("days").innerText = Math.floor(distance / (day)),
        document.getElementById("hours").innerText = Math.floor((distance % (day)) / (hour)),
        document.getElementById("minutes").innerText = Math.floor((distance % (hour)) / (minute)),
        document.getElementById("seconds").innerText = Math.floor((distance % (minute)) / second);

      
        if (distance < 0) {
            document.getElementById("headline").innerText = "Happy New Year 2026!";
            document.getElementById("countdown").style.display = "none";
            document.getElementById("content").style.display = "block";
            clearInterval(x);
        }
    }, 0)
}());
