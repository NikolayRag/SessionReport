async function load(){
	let items=await fetch('/activities').then(r=>r.json());

	let t="<tr><th>Title</th><th>Minutes</th><th>Note</th><th></th></tr>";

	let total=0;
	let groups={};

	for(let x of items){
		total+=x.minutes;
		groups[x.title]=(groups[x.title]||0)+x.minutes;

		t+=`
		<tr>
			<td>${x.title}</td>
			<td>${x.minutes}</td>
			<td>${x.note}</td>
			<td><button onclick="del(${x.id})">Delete</button></td>
		</tr>`;
	}

	tbl.innerHTML=t;

	let r="<b>Total:</b> "+total+" min<br><br>";
	for(let k in groups)
		r+=k+": "+groups[k]+" min<br>";

	report.innerHTML=r;
}

async function save(){
	await fetch('/activities',{
		method:'POST',
		headers:{'Content-Type':'application/json'},
		body:JSON.stringify({
			title:title.value,
			minutes:+minutes.value,
			note:note.value
		})
	});

	title.value="";
	minutes.value="";
	note.value="";

	load();
}

async function del(id){
	await fetch('/activities/'+id,{method:'DELETE'});
	load();
}

load();

//log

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
