        let isRunning = false;
        let startTime;
        let elapsedTime = 0;
        let timerInterval;

        const secondHand = document.querySelector(".seconds");
        const minuteHand = document.querySelector(".minutes");
        const digitalDisplay = document.getElementById("digitalDisplay");
        const startStopBtn = document.getElementById("startStop");
        const lapBtn = document.getElementById("lap");
        const resetBtn = document.getElementById("reset");
        const lapsList = document.getElementById("laps");

        function formatTime(ms) {
            let totalSeconds = Math.floor(ms / 1000);
            let minutes = Math.floor(totalSeconds / 60);
            let seconds = totalSeconds % 60;
            let milliseconds = Math.floor((ms % 1000) / 10);

            return (
                String(minutes).padStart(2, "0") + ":" +
                String(seconds).padStart(2, "0") + ":" +
                String(milliseconds).padStart(2, "0")
            );
        }

        function updateStopwatch() {
            const time = Date.now() - startTime + elapsedTime;
            const seconds = (time / 1000) % 60;
            const minutes = (time / (1000 * 60)) % 60;

            const secondDeg = (seconds / 60) * 360;
            const minuteDeg = (minutes / 60) * 360;

            secondHand.style.transform = `rotate(${secondDeg}deg)`;
            minuteHand.style.transform = `rotate(${minuteDeg}deg)`;

            digitalDisplay.textContent = formatTime(time);
        }

        function startStop() {
            if (!isRunning) {
                startTime = Date.now();
                timerInterval = setInterval(updateStopwatch, 10);
                startStopBtn.textContent = "Pause";
                isRunning = true;
            } else {
                clearInterval(timerInterval);
                elapsedTime += Date.now() - startTime;
                startStopBtn.textContent = "Start";
                isRunning = false;
            }
        }

        function reset() {
            clearInterval(timerInterval);
            elapsedTime = 0;
            secondHand.style.transform = `rotate(0deg)`;
            minuteHand.style.transform = `rotate(0deg)`;
            digitalDisplay.textContent = "00:00:00";
            lapsList.innerHTML = "";
            startStopBtn.textContent = "Start";
            isRunning = false;
        }

        function recordLap() {
            if (isRunning) {
                const lapTime = digitalDisplay.textContent;
                const li = document.createElement("li");
                li.textContent = `Lap: ${lapTime}`;
                lapsList.appendChild(li);
            }
        }

        startStopBtn.addEventListener("click", startStop);
        resetBtn.addEventListener("click", reset);
        lapBtn.addEventListener("click", recordLap);