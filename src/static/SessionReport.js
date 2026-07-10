async function load(){

    let data=await fetch("/activities").then(r=>r.json());

    let html=
    `<tr><th>TOPIC</th><th>TIME</th><th></th></tr>`;

    let total=0;

    for(let x of data){

        let mins=duration(x.intervals);

        total+=mins;

        html+=`
        <tr>
        <td>${x.topic}</td>
        <td>${mins} min</td>
        <td>
        <button onclick="remove(${x.id})">×</button>
        </td>
        </tr>`;
    }


    tbl.innerHTML=html;

    report.innerHTML=
        `<strong>${total}</strong> min total`;

}



async function save(){

    await fetch("/activities",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            topic:topic.value,
            goals:goals.value,
            description1:description1.value,
            description2:description2.value,
            intervals:JSON.stringify(intervals)
        })
    });

    load();
}


async function remove(id){

    await fetch(
    	"/activities/"+id,
    	{
        	method:"DELETE"
	    }
	);

    load();
}


let intervals=[];
let start=null;


function toggleTimer(){

    if(timer.checked){
        start=new Date();
    } else {
        let end=new Date();

        intervals.push({
            begin:start.toISOString(),
            end:end.toISOString(),
            comment:""
        });

        start=null;
    }
}

function duration(text){

    let arr=JSON.parse(text);

    return Math.round(
        arr.reduce(
            (s,x)=>
            s+(new Date(x.end)-new Date(x.begin))/60000,
            0
        )
    );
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
