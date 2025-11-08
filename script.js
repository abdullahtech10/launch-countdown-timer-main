//set launch date
const launchDate = new Date('Dec 31, 2025 00:00:00').getTime()

const dayEl = document.querySelector('.day-countdown')
const hourEl = document.querySelector('.hrs-countdown')
const minEl = document.querySelector('.min-countdown')
const secEl = document.querySelector('.sec-countdown')

function updateCountdown(){
    const now = new Date().getTime()
    const gap = launchDate - now

    //time calc
    const second = 1000
    const minute = second * 60
    const hour = minute * 60
    const day = hour * 24

    const days = Math.floor(gap/day)
    const hours = Math.floor((gap % day) / hour )
    const minutes = Math.floor((gap % hour) / minute)
    const seconds = Math.floor((gap % minute) / second)


    dayEl.textContent = days.toString().padStart(2, '0')
    hourEl.textContent = hours.toString().padStart(2, '0')
    minEl.textContent = minutes.toString().padStart(2, '0')
    secEl.textContent =  seconds.toString().padStart(2, '0')

    if(gap < 0){
        clearInterval(countdown)
        document.querySelector('.countdown-con').innerHTML = `<h2>Launched!</h2>`
    }
}

const countdown = setInterval(updateCountdown, 1000)
updateCountdown()