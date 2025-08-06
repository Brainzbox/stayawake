let wakelock = null;

function updateClock() {
  const hour = document.getElementById("clockHour");
  const minute = document.getElementById("cloudMIN");
  const timeNow = new Date();
  hour.textContent = timeNow.getHours().toString().padStart(2, 0);
  minute.textContent = timeNow.getMinutes().toString().padStart(2, 0);
}

function updateWLStatus(active) {
  const wLStatusText = document.getElementById("wakelock-status");
  if (active) {
    wLStatusText.textContent = "ACTIVE";
    wLStatusText.style.color = "#00ff00";
  } else {
    wLStatusText.textContent = "INACTIVE";
    wLStatusText.style.color = "#ff5555";
  }
}

async function requestWakeLock() {
  try {
    wakelock = await navigator.wakeLock.request("screen");

    wakelock.addEventListener("release", () => {
      console.log("Wake Lock has been released");
      updateWLStatus(false);
      if (document.visibilityState === "visible") {
        requestWakeLock;
      }
    });

    console.log("Wake Lock is activated");
    updateWLStatus(true);
  } catch (error) {
    console.error(`Wake Lock error: ${error.name}, ${error.message}`);
    updateWLStatus(false);
    setTimeout(() => requestWakeLock(), 5000);
  }
}

document.addEventListener("visibilitychange", () => {
  if (wakelock !== null && document.visibilityState === "visible") {
    requestWakeLock();
  }
});

updateClock();
setInterval(updateClock, 1000);
requestWakeLock();
