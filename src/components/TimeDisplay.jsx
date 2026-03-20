import {useState,useEffect} from "react";
function TimeDisplay(){
    const [time,setTime]=useState(new Date().toLocaleString());

    useEffect(()=>{
        const interval=setInterval(()=>{
            setTime(new Date().toLocaleString());
        },1000);

        return ()=>clearInterval(interval);
    },[]);
    return <p>Current Time:{time}</p>;
}
export default TimeDisplay;