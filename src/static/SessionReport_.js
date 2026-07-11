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


load();

