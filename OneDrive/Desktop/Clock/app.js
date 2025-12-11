setInterval(() => {
    let currentDate = new Date()
    let arrayDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    let days = arrayDays[currentDate.getDay()]
    console.log(days)
    let hours = currentDate.getHours()
    console.log(hours);
    let min = currentDate.getMinutes()
    console.log(min);
    let sec = currentDate.getSeconds()
    console.log(sec)

    let today = document.getElementById("day")
    today.innerHTML = days


    let hr1 = document.getElementById("hr")
    hr1.innerHTML = (hours)


    let mint = document.getElementById("min")
    mint.innerHTML = min


    let second = document.getElementById("sec")
    second.innerHTML = sec






}, 1000)