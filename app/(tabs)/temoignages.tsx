// app/(tabs)/temoignages.tsx
import { StyleSheet, Text, View } from 'react-native';

export default function TemoignagesScreen() {
return (
<View style={styles.container}>
    <Text style={styles.text}>Page Témoignages (brouillon)</Text>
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
