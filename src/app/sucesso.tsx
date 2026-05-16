import { useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function SucessoScreen() {
  const router = useRouter()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.container}>
        <View style={styles.icone}>
          <Text style={styles.check}>✓</Text>
        </View>
        <Text style={styles.title}>Cartão criado com sucesso!</Text>
        <Text style={styles.sub}>Seu cartão de dev mobile está pronto!</Text>
        <TouchableOpacity style={styles.btn} onPress={() => router.replace("/" as any)}>
          <Text style={styles.btnText}>Criar outro cartão</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  icone: { width: 90, height: 90, borderRadius: 45, backgroundColor: "#10B981", alignItems: "center", justifyContent: "center", marginBottom: 28 },
  check: { fontSize: 44, color: "#fff", fontWeight: "bold" },
  title: { fontSize: 24, fontWeight: "bold", color: "#111827", textAlign: "center", marginBottom: 12 },
  sub: { fontSize: 15, color: "#6B7280", textAlign: "center", marginBottom: 40 },
  btn: { backgroundColor: "#5B21B6", paddingVertical: 14, paddingHorizontal: 40, borderRadius: 12 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
})