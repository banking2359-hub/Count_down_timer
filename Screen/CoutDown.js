import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useState, useEffect, useRef } from "react"
const CountDown = () => {
    const [isRunning, setIsRunning] = useState(false)
    const lastTickRef = useRef(null)
    const [elapsedTime, setElapsedTime] = useState(0)
    const IntervalRef = useRef(null)
    const lastDateRef = useRef(null)
    const checkStopRef = useRef(false)

    useEffect(() => {
        if (isRunning) {
            if (checkStopRef.current) {
                lastTickRef.current += Date.now() - lastDateRef.current
            }
            else
                lastTickRef.current = Date.now()
            IntervalRef.current = setInterval(() => {
                lastDateRef.current = Date.now()
                setElapsedTime(Date.now() - lastTickRef.current)
            }, 1)
        }

        return () => clearInterval(IntervalRef.current)
    }, [isRunning])
    const start = () => {
        setIsRunning(true)
    }
    const stop = () => {
        setIsRunning(false)
        if (isRunning)
            checkStopRef.current = true
    }
    const restart = () => {
        setIsRunning(false)
        setElapsedTime(0)
        checkStopRef.current = false
    }
    function timeFormat() {
        const H = Math.floor(elapsedTime / (1000 * 60 * 60))
        const M = Math.floor((elapsedTime / (1000 * 60)) % 60)
        const S = Math.floor((elapsedTime / (1000)) % 60)
        return `${M.toString().padStart(2, '0')}:${S.toString().padStart(2, '0')}`
    }
    return (
        <View style={styles.container}>
            <View style={styles.innerContainer}>
                <Text style={{ fontSize: 60, color: 'black' }}>{timeFormat()}</Text>
                <View style={styles.bar}>
                    <TouchableOpacity onPress={start}><Text style={[styles.text, styles.start]}>start</Text></TouchableOpacity>
                    <TouchableOpacity onPress={stop}><Text style={[styles.text, styles.stop]}>stop</Text></TouchableOpacity>
                    <TouchableOpacity onPress={restart}><Text style={[styles.text, styles.restart]}>reset</Text></TouchableOpacity>
                </View>
            </View>
        </View>
    )
}

export default CountDown
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    innerContainer: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-evenly',
        width: '90%',
        height: '20%',
        textAlign: 'center',
        borderRadius: 30,
        borderColor: 'red',
        borderWidth: 2
    },
    bar: {
        display: 'flex',
        flexDirection: 'row',
        gap: 30
    },
    text: {
        fontSize: 40,
    },
    stop: {
        backgroundColor: '#fe1900fc',
        borderRadius: 15,
        paddingVertical: 3,
        paddingHorizontal: 10,
        textAlign: 'center'
    },
    start: {
        backgroundColor: '#43c928',
        borderRadius: 15,
        paddingVertical: 3,
        paddingHorizontal: 10,
        textAlign: 'center'
    },
    restart: {
        backgroundColor: '#28c9b1',
        borderRadius: 15,
        paddingVertical: 3,
        paddingHorizontal: 15,
        textAlign: 'center'
    }
})