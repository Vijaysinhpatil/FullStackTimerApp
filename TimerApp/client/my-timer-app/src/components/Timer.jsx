import { useEffect, useRef, useState } from "react";
import './timer.css'
import axios from 'axios'
const Timer = () => {

    //state managment
      
    const [time , setTime] = useState()
    const [isRunning , setIsRunning] = useState(false)
    const intervalRef = useRef();

    //  useEffect Pattern - Interval Management

    useEffect(() => {
        if(isRunning)
        {
            intervalRef.current = setInterval(() => {
                setTime(prevTime => prevTime + 1);
            } , 1000)
        } else {
            clearInterval(intervalRef)
        }

        return () => clearInterval(intervalRef.current);
    } , [isRunning])
    
    useEffect(() => {
       const responce = axios.get('http://localhost:4000/time')
       responce.then((res) => {
            setTime(res.data.time)          
       }).catch((err) => { 
        console.log("Error is Occured" , err);
       })
    } , [])


    const startTime = () => setIsRunning(true)
    const pauseTimer = () => {
       setIsRunning(false)
       axios.post('http://localhost:4000/time' , {time})
    }
    const resetTimer = () => {
        setIsRunning(false)
        setTime(0)
         axios.post('http://localhost:4000/time/reset')
    }

    const formatTime = (second) => {
         const mins = Math.floor(second / 60)
         const secs = second % 60;

         return `${mins.toString().padStart(2,'0')} : ${secs.toString().padStart(2,'0')}`
    }
    return(
       <div className="timer-app">
      <h1>Timer</h1>
      <div className="timer-display">
        {formatTime(time)}
      </div>
      <div className="timer-controls">
        {!isRunning ? (
          <button onClick={startTime}>Start</button>
        ) : (
          <button onClick={pauseTimer}>Pause</button>
        )}
        <button onClick={resetTimer}>Reset</button>
      </div>
    </div>
  );
    
}
export default Timer;