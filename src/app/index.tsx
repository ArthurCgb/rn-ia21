import { useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function HomeScreen() {
  const router = useRouter()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.container}>
        <Text style={styles.title}>DevCard</Text>
        <Text style={styles.sub}>Seu cartão de visita digital de dev mobile</Text>
        <TouchableOpacity style={styles.btn} onPress={() => router.push("/cadastro" as any)}>
          <Text style={styles.btnText}>Criar meu cartão</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  title: { fontSize: 42, fontWeight: "bold", color: "#5B21B6", marginBottom: 8 },
  sub: { fontSize: 15, color: "#6B7280", textAlign: "center", marginBottom: 48 },
  btn: { backgroundColor: "#5B21B6", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
}
)