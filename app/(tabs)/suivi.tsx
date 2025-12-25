// app/(tabs)/suivi.tsx
import { StyleSheet, Text, View } from 'react-native';

export default function SuiviScreen() {
return (
<View style={styles.container}>
    <Text style={styles.text}>Page Mon Suivi (brouillon)</Text>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
backgroundColor: '#fff',
},
text: {
fontSize: 18,
},
});
