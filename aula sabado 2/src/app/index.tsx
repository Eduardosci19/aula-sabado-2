import React, { useState, useEffect, useRef } from 'react'
import { View, Text, StyleSheet, Alert } from 'react-native'
import { TimerDisplay } from '@/components/TimerDisplay'
import { Controls } from '@/components/Controls'

export default function PomodoroTimer() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60)
  const [active, setActive] = useState(false)
  const [completedCycles, setCompletedCycles] = useState(0)

  const timerId = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (active) {
      timerId.current = setInterval(() => {
        setSecondsLeft((currentSeconds) => {
          if (currentSeconds === 0) {
            if (timerId.current) clearInterval(timerId.current)
            setActive(false)
            setCompletedCycles((count) => count + 1)
            Alert.alert('Ciclo finalizado!')
            return 25 * 60
          }
          return currentSeconds - 1
        })
      }, 1000)
    } else {
      if (timerId.current) clearInterval(timerId.current)
    }

    return () => {
      if (timerId.current) clearInterval(timerId.current)
    }
  }, [active])

  const toggleTimer = () => setActive((prev) => !prev)
  const resetTimer = () => {
    setActive(false)
    setSecondsLeft(25 * 60)
  }

  return (
    <View style={styles.wrapper}>
      <Text style={styles.header}>POMODORO</Text>
      <TimerDisplay time={secondsLeft} />
      <Controls
        isRunning={active}
        onStartPause={toggleTimer}
        onReset={resetTimer}
      />
      <Text style={styles.cycleCounter}>Ciclos concluídos: {completedCycles}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 24,
  },
  cycleCounter: {
    marginTop: 48,
    fontSize: 18,
  },
})
