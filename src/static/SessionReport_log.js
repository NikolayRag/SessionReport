const logPanel = document.getElementById("logPanel");
const logElement = document.getElementById("log");

function toggleLog(){
	logPanel.classList.toggle("open");
}

async function refreshLog(){
	const lines = await fetch("/log").then(r => r.json());

	logElement.textContent = lines.join("\\n\\n");

	logElement.scrollTop = logElement.scrollHeight;
}

setInterval(refreshLog, 1000);
