import { View, Button, StyleSheet } from 'react-native'

type ControlsProps = {
  running: boolean
  toggleStartPause: () => void
  resetTimer: () => void
}

export function TimerControls({ running, toggleStartPause, resetTimer }: ControlsProps) {
  return (
    <View style={styles.wrapper}>
      <Button
        title={running ? 'Pause' : 'Start'}
        onPress={toggleStartPause}
      />
      <View style={styles.separator} />
      <Button title="Reset" onPress={resetTimer} />
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    marginTop: 16,
  },
  separator: {
    width: 12,
  },
})
