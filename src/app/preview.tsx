import { useLocalSearchParams, useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function PreviewScreen() {
  const router = useRouter()
  const { nome, cargo, empresa, anos, tecnologia, cor } = useLocalSearchParams<{
    nome: string; cargo: string; empresa: string; anos: string; tecnologia: string; cor: string
  }>()

  function getCorFundo() {
    if (cor === "verde") return "#059669"
    if (cor === "roxo") return "#7C3AED"
    return "#2563EB"
  }

  function getBadge() {
    const n = Number(anos)
    if (n <= 2) return { label: "Júnior", cor: "#6B7280" }
    if (n <= 5) return { label: "Pleno", cor: "#2563EB" }
    return { label: "Sênior", cor: "#D97706" }
  }

  const badge = getBadge()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.container}>
        <Text style={styles.title}>Seu Cartão</Text>

        <View style={[styles.card, { backgroundColor: getCorFundo() }]}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{nome?.[0].toUpperCase()}</Text>
          </View>
          <Text style={styles.nome}>{nome}</Text>
          <Text style={styles.cargo}>{cargo}{empresa ? ` • ${empresa}` : ""}</Text>
          <Text style={styles.tec}>Especialista em {tecnologia}</Text>
          <View style={[styles.badge, { backgroundColor: badge.cor }]}>
            <Text style={styles.badgeText}>{badge.label}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.btnOutline} onPress={() => router.back()}>
          <Text style={styles.btnOutlineText}>Editar dados</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={() => router.replace("/sucesso" as any)}>
          <Text style={styles.btnText}>Finalizar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 32 },
  title: { fontSize: 24, fontWeight: "bold", color: "#111827", marginBottom: 24 },
  card: { borderRadius: 20, padding: 28, alignItems: "center", marginBottom: 32 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: "rgba(255,255,255,0.3)", alignItems: "center", justifyContent: "center", marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  nome: { fontSize: 22, fontWeight: "bold", color: "#fff", marginBottom: 4 },
  cargo: { fontSize: 14, color: "rgba(255,255,255,0.85)", marginBottom: 12 },
  tec: { fontSize: 14, color: "rgba(255,255,255,0.9)", marginBottom: 16 },
  badge: { borderRadius: 20, paddingVertical: 6, paddingHorizontal: 20 },
  badgeText: { color: "#fff", fontWeight: "bold", fontSize: 13 },
  btnOutline: { borderWidth: 1, borderColor: "#5B21B6", borderRadius: 12, paddingVertical: 14, alignItems: "center", marginBottom: 12 },
  btnOutlineText: { color: "#5B21B6", fontSize: 16, fontWeight: "bold" },
  btn: { backgroundColor: "#5B21B6", paddingVertical: 14, borderRadius: 12, alignItems: "center" },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
})