
function showPage(number) {
    const pages = document.querySelectorAll('.page');

    pages.forEach(page => {
        page.classList.remove('active');
    });

    const selectedPage = document.getElementById('page' + number);

    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Membuat kalender Januari 2027
function createCalendar() {
    const calendar = document.getElementById('calendarDates');

    if (!calendar) return;

    const daysInMonth = 31;
    const firstDay = 4; // Januari 2027 dimulai hari Jumat
    const emptyDays = firstDay - 1;

    for (let i = 0; i < emptyDays; i++) {
        const empty = document.createElement('span');
        calendar.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = document.createElement('span');
        date.textContent = day;

        if (day === 1) {
            date.classList.add('special-date');
        }

        calendar.appendChild(date);
    }
}

createCalendar();

let radioPlaying = false;

function toggleRadio() {
    const frame = document.getElementById("radioFrame");
    const button = document.querySelector(".radio-button");

    radioPlaying = !radioPlaying;

    frame.contentWindow.postMessage(
        JSON.stringify({
            event: "command",
            func: radioPlaying ? "playVideo" : "pauseVideo",
            args: []
        }),
        "*"
    );

    button.textContent = radioPlaying
        ? "Ⅱ PAUSE MUSIC"
        : "▶ PLAY MUSIC";
}