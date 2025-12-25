import { ScrollView, StyleSheet, Text, View } from 'react-native';
export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenue sur Info-Endo 💛</Text>
        <Text style={styles.subtitle}>
          Ce blog est dédié à mieux comprendre l'endométriose. 
          Retrouvez ici nos derniers articles, nos ressources et des témoignages.
        </Text>
      </View>

      {/* Section Statisqtiques */}
      <View style={styles.statsBox}>
        <Text style={styles.statsTitle}>Statistiques :</Text>
        <Text style={styles.statItem}>• 1 femme sur 10 est touchée</Text>
        <Text style={styles.statItem}>• 7 ans de retard diagnostic en moyenne</Text>
        <Text style={styles.statItem}>• 190 millions de personnes concernées dans le monde</Text>
      </View>

      {/* Section principale */}
<View style={styles.section}>
  <Text style={styles.sectionTitle}>QU'EST-CE QUE L'ENDOMÉTRIOSE ?</Text>
  
  <Text style={styles.paragraph}>
    <Text style={styles.italic}>Avant-propos :</Text> Nous souhaitons bien sûr inclure 
    les personnes transgenres. Aussi parlons-nous autant que possible de personnes 
    atteintes ou de personnes menstruées atteintes.
  </Text>

  <Text style={styles.paragraph}>
    L'endométriose touche 1 personne menstruée sur 10. Maladie longtemps ignorée, 
    parfois très difficile à vivre au quotidien, l'endométriose se définit comme 
    la présence en dehors de la cavité utérine de tissu semblable à la muqueuse 
    utérine qui subira, lors de chacun des cycles menstruels ultérieurs, 
    l'influence des modifications hormonales.
  </Text>

  <Text style={styles.paragraph}>
    Cette maladie peut provoquer des douleurs pelviennes invalidantes, ainsi que 
    d'autres symptômes selon la localisation des lésions. Elle peut aussi être 
    une cause d'infertilité. Le retard moyen de diagnostic est d'environ 7 ans.
  </Text>
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  header: {
    padding: 20,
    alignItems: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#BE185D',
    textAlign: 'center',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },

  statsBox: {
    backgroundColor: '#FEF3C7',      // Fond jaune clair
    borderLeftWidth: 4,              // Bordure gauche de 4px
    borderLeftColor: '#F59E0B',      // Couleur de la bordure (jaune)
    padding: 16,                     // Espacement intérieur
    marginHorizontal: 20,            // Marges gauche et droite (20px)
    marginBottom: 20,                // Marge en bas
    borderRadius: 8,                 // Coins arrondis
  },

  statsTitle: {
    fontWeight: 'bold',              // Texte en gras
    color: '#92400E',                // Marron foncé
    marginBottom: 8,                 // Espace en dessous
    fontSize: 16,
  },

  statItem: {
    color: '#92400E',                // Marron foncé
    marginVertical: 2,               // Petite marge verticale entre chaque ligne
    fontSize: 14,
  },
  section: {
  backgroundColor: '#FDF2F8',      // Rose très clair
  padding: 20,                     // Espacement intérieur
  marginHorizontal: 20,            // Marges gauche et droite
  marginBottom: 20,                // Marge en bas
  borderRadius: 12,                // Coins arrondis
},
sectionTitle: {
  fontSize: 22,                    // Grande taille
  fontWeight: 'bold',              // Gras
  color: '#DB2777',                // Rose
  marginBottom: 16,                // Espace en dessous
},
paragraph: {
  fontSize: 15,                    // Taille normale
  color: '#374151',                // Gris foncé
  lineHeight: 24,                  // Espacement entre les lignes
  marginBottom: 16,                // Espace entre les paragraphes
},
italic: {
  fontStyle: 'italic',             // Italique
  fontWeight: '600',               // Semi-gras
},
});