import { View, Text, StyleSheet } from 'react-native'

type TimerProps = {
  duration: number
}

export function DisplayTimer({ duration }: TimerProps) {
  const mins = Math.floor(duration / 60)
  const secs = duration % 60

  const displayTime = `${mins.toString().padStart(2, '0')}:${secs
    .toString()
    .padStart(2, '0')}`

  return (
    <View style={styles.wrapper}>
      <Text style={styles.timerText}>{displayTime}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 24,
  },
  timerText: {
    fontSize: 60,
    fontWeight: '700',
  },
})
