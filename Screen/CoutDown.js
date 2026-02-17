import { View, Text, StyleSheet, Pressable } from "react-native"
import { useState, useEffect, useRef } from "react"
const CountDown = () => {

    const start = () => {

    }
    const stop = () => {

    }
    const restart = () => {

    }
    return (
        <View style={styles.container}>
            <View style={styles.innerContainer}>
                <Text style={{ fontSize: 60, color: 'black' }}>00:00:00</Text>
                <View style={styles.bar}>
                    <Pressable><Text style={[styles.text, styles.start]}>start</Text></Pressable>
                    <Pressable><Text style={[styles.text, styles.stop]}>stop</Text></Pressable>
                    <Pressable><Text style={[styles.text, styles.restart]}>reset</Text></Pressable>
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