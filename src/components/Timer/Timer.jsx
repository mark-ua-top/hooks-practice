import { useEffect, useRef, useState } from "react"

export const Timer = () => {
    const [timer, setTimer] = useState(0)

    // Запускає таймер при запуску сторінки
    // useEffect(() => {
    //     setInterval(() => {
    //         setTimer(timer + 1)
    //     }, 1000)
    // }, [timer])

    // Запускає таймер по нажатю кнопки
    // let startIntervalId = null
    const intervalId = useRef(null)

    const startTimer = () => {
        intervalId.current = setInterval(() => {
            setTimer((prevtimer) => prevtimer + 1)
            console.log(timer)
        }, 1000)
    }
    const stopTimer = () => {
        console.log(intervalId.current)
        clearInterval(intervalId.current)
    }


    return <>
        <p>{timer}</p>
        <button onClick={startTimer}>start</button>
        <button onClick={stopTimer}>stop</button>
    </>
}