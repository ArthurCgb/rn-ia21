import { useRouter } from "expo-router"
import { useState } from "react"
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function CadastroScreen() {
  const router = useRouter()

  const [nome, setNome] = useState("")
  const [cargo, setCargo] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [anos, setAnos] = useState("")
  const [tecnologia, setTecnologia] = useState("")
  const [cor, setCor] = useState("azul")
  const [erros, setErros] = useState<Record<string, string>>({})

  function validar() {
    const e: Record<string, string> = {}
    if (nome.trim().length < 3) e.nome = "Mínimo 3 caracteres"
    if (!cargo.trim()) e.cargo = "Campo obrigatório"
    if (!anos || Number(anos) <= 0) e.anos = "Informe um número maior que 0"
    if (!tecnologia.trim()) e.tecnologia = "Campo obrigatório"
    setErros(e)
    return Object.keys(e).length === 0
  }

  function handleGerar() {
    if (!validar()) return
    router.push({ pathname: "/preview" as any, params: { nome, cargo, empresa, anos, tecnologia, cor } })
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Cadastro</Text>
        <Text style={styles.sub}>Preencha seus dados de dev</Text>

        <Text style={styles.label}>Nome completo</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="João Silva" />
        {erros.nome && <Text style={styles.erro}>{erros.nome}</Text>}

        <Text style={styles.label}>Cargo</Text>
        <TextInput style={styles.input} value={cargo} onChangeText={setCargo} placeholder="Dev Mobile" />
        {erros.cargo && <Text style={styles.erro}>{erros.cargo}</Text>}

        <Text style={styles.label}>Empresa (opcional)</Text>
        <TextInput style={styles.input} value={empresa} onChangeText={setEmpresa} placeholder="Empresa S.A." />

        <Text style={styles.label}>Anos de experiência</Text>
        <TextInput style={styles.input} value={anos} onChangeText={setAnos} placeholder="0" keyboardType="numeric" />
        {erros.anos && <Text style={styles.erro}>{erros.anos}</Text>}

        <Text style={styles.label}>Tecnologia favorita</Text>
        <TextInput style={styles.input} value={tecnologia} onChangeText={setTecnologia} placeholder="React Native" />
        {erros.tecnologia && <Text style={styles.erro}>{erros.tecnologia}</Text>}

        <Text style={styles.label}>Cor do cartão</Text>
        <View style={{ flexDirection: "row", gap: 12, marginTop: 8 }}>
          {["azul", "verde", "roxo"].map((c) => (
            <TouchableOpacity
              key={c}
              style={[styles.corBtn, cor === c && styles.corBtnAtivo]}
              onPress={() => setCor(c)}
            >
              <Text style={{ color: cor === c ? "#fff" : "#374151", fontWeight: "600" }}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleGerar}>
          <Text style={styles.btnText}>Gerar Cartão</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 32 },
  title: { fontSize: 28, fontWeight: "bold", color: "#111827", marginBottom: 4 },
  sub: { fontSize: 14, color: "#6B7280", marginBottom: 24 },
  label: { fontSize: 14, fontWeight: "600", color: "#374151", marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 8, padding: 12, fontSize: 15 },
  erro: { color: "#EF4444", fontSize: 12, marginTop: 4 },
  corBtn: { borderWidth: 1, borderColor: "#D1D5DB", borderRadius: 8, paddingVertical: 8, paddingHorizontal: 20 },
  corBtnAtivo: { backgroundColor: "#5B21B6", borderColor: "#5B21B6" },
  btn: { backgroundColor: "#5B21B6", paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 32 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
})