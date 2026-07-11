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
