import { useMemo, useState } from "react";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ListRenderItem,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

type Guest = {
  id: string;
  name: string;
  arrived: boolean;
};

const colors = {
  background: "#F5F7F3",
  white: "#FFFFFF",
  ink: "#20352A",
  muted: "#78857D",
  green: "#32634D",
  greenLight: "#E8F1E9",
  greenBorder: "#D5E4D8",
  border: "#E6EBE5",
  red: "#B84C43",
  redLight: "#FFF0ED",
  amber: "#B7792A",
};

export default function GuestListScreen() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const arrivedCount = useMemo(
    () => guests.filter((guest) => guest.arrived).length,
    [guests],
  );
  const waitingCount = guests.length - arrivedCount;

  function addGuest() {
    const cleanName = name.trim().replace(/\s+/g, " ");

    if (!cleanName) {
      setError("Qonağın adını yaz.");
      return;
    }

    const duplicate = guests.some(
      (guest) => guest.name.toLocaleLowerCase() === cleanName.toLocaleLowerCase(),
    );

    if (duplicate) {
      setError("Bu adda qonaq artıq siyahıdadır.");
      return;
    }

    const newGuest: Guest = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: cleanName,
      arrived: false,
    };

    // Create: immutable update keeps React state changes visible.
    setGuests((current) => [newGuest, ...current]);
    setName("");
    setError("");
    Keyboard.dismiss();
  }

  function toggleArrival(id: string) {
    // Update: copy the array and only the matching guest object.
    setGuests((current) =>
      current.map((guest) =>
        guest.id === id ? { ...guest, arrived: !guest.arrived } : guest,
      ),
    );
  }

  function removeGuest(id: string) {
    // Delete: filter returns a new array without the selected guest.
    setGuests((current) => current.filter((guest) => guest.id !== id));
  }

  function removeArrivedGuests() {
    setGuests((current) => current.filter((guest) => !guest.arrived));
  }

  const renderGuest: ListRenderItem<Guest> = ({ item }) => (
    <View style={[styles.guestCard, item.arrived && styles.guestCardArrived]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.name}: ${item.arrived ? "gəldi" : "gəlməyib"}. Gəliş statusunu dəyiş.`}
        accessibilityState={{ selected: item.arrived }}
        onPress={() => toggleArrival(item.id)}
        style={({ pressed }) => [styles.guestInfo, pressed && styles.pressed]}
      >
        <View style={[styles.avatar, item.arrived && styles.avatarArrived]}>
          <Text style={styles.avatarText}>{item.name.slice(0, 1).toUpperCase()}</Text>
        </View>
        <View style={styles.guestCopy}>
          <Text style={[styles.guestName, item.arrived && styles.guestNameArrived]}>
            {item.name}
          </Text>
          <View style={styles.statusRow}>
            <View
              style={[styles.statusDot, item.arrived && styles.statusDotArrived]}
            />
            <Text style={[styles.statusText, item.arrived && styles.statusTextArrived]}>
              {item.arrived ? "Gəldi" : "Gözlənilir"}
            </Text>
          </View>
        </View>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.name} ${item.arrived ? "gəlməyib kimi işarələ" : "gəldi kimi işarələ"}`}
        onPress={() => toggleArrival(item.id)}
        style={({ pressed }) => [
          styles.iconButton,
          item.arrived && styles.iconButtonArrived,
          pressed && styles.pressed,
        ]}
      >
        <Ionicons
          name={item.arrived ? "checkmark" : "checkmark-outline"}
          size={19}
          color={item.arrived ? colors.white : colors.green}
        />
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${item.name} qonağını sil`}
        onPress={() => removeGuest(item.id)}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
      >
        <Ionicons name="trash-outline" size={18} color={colors.red} />
      </Pressable>
    </View>
  );

  const listHeader = (
    <View>
      <View style={styles.brandRow}>
        <View style={styles.brandIcon}>
          <Ionicons name="people-outline" size={21} color={colors.green} />
        </View>
        <Text style={styles.eyebrow}>REACT NATIVE · DƏRS 7</Text>
      </View>

      <Text style={styles.title}>Qonaq siyahısı</Text>
      <Text style={styles.subtitle}>
        Qonaqları əlavə et, gəlişlərini qeyd et və siyahını idarə et.
      </Text>

      <View style={styles.statsRow}>
        <StatCard label="ÜMUMİ" value={guests.length} icon="people" />
        <StatCard label="GƏLİB" value={arrivedCount} icon="checkmark-circle" tone="green" />
        <StatCard label="GÖZLƏNİLİR" value={waitingCount} icon="time" tone="amber" />
      </View>

      <View style={styles.formCard}>
        <Text style={styles.fieldLabel}>Yeni qonaq</Text>
        <View style={styles.inputRow}>
          <TextInput
            accessibilityLabel="Qonağın adı"
            value={name}
            onChangeText={(value) => {
              setName(value);
              if (error) setError("");
            }}
            onSubmitEditing={addGuest}
            placeholder="Məsələn, Aysel"
            placeholderTextColor="#A0AAA2"
            returnKeyType="done"
            autoCapitalize="words"
            maxLength={40}
            style={styles.input}
          />
          <Pressable
            accessibilityRole="button"
            onPress={addGuest}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          >
            <Ionicons name="add" size={21} color={colors.white} />
            <Text style={styles.addButtonText}>Əlavə et</Text>
          </Pressable>
        </View>
        {error ? (
          <View style={styles.errorRow}>
            <Ionicons name="alert-circle-outline" size={15} color={colors.red} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <Text style={styles.fieldHint}>Boş və təkrar adlar əlavə olunmur.</Text>
        )}
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Qonaqlar</Text>
          <Text style={styles.sectionHint}>Statusu dəyişmək üçün qonağa toxun.</Text>
        </View>
        {arrivedCount > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={removeArrivedGuests}
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
          >
            <Ionicons name="person-remove-outline" size={16} color={colors.red} />
            <Text style={styles.clearButtonText}>Gələnləri sil</Text>
          </Pressable>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          data={guests}
          keyExtractor={(guest) => guest.id}
          renderItem={renderGuest}
          ListHeaderComponent={listHeader}
          ListEmptyComponent={<EmptyList />}
          contentContainerStyle={styles.page}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.rowGap} />}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function StatCard({
  label,
  value,
  icon,
  tone = "default",
}: {
  label: string;
  value: number;
  icon: "people" | "checkmark-circle" | "time";
  tone?: "default" | "green" | "amber";
}) {
  const iconColor = tone === "green" ? colors.green : tone === "amber" ? colors.amber : colors.muted;
  const iconBg = tone === "green" ? colors.greenLight : tone === "amber" ? "#FBF1E2" : "#EEF1ED";

  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={17} color={iconColor} />
      </View>
      <Text style={[styles.statValue, tone === "green" && styles.statValueGreen]}>
        {value}
      </Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function EmptyList() {
  return (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIcon}>
        <Ionicons name="person-add-outline" size={24} color={colors.green} />
      </View>
      <Text style={styles.emptyTitle}>Siyahı hələ boşdur</Text>
      <Text style={styles.emptyText}>İlk qonağın adını yuxarıda əlavə et.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  page: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 18 },
  brandIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.greenLight,
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: { color: colors.muted, fontSize: 10, letterSpacing: 1.4, fontWeight: "800" },
  title: { color: colors.ink, fontSize: 29, lineHeight: 36, fontWeight: "800", letterSpacing: -0.5 },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 5 },
  statsRow: { flexDirection: "row", gap: 9, marginTop: 20 },
  statCard: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 17,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statIcon: { width: 31, height: 31, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  statValue: { color: colors.ink, fontSize: 21, fontWeight: "800", marginTop: 5 },
  statValueGreen: { color: colors.green },
  statLabel: { color: colors.muted, fontSize: 8, fontWeight: "800", letterSpacing: 0.8, marginTop: 2 },
  formCard: {
    marginTop: 18,
    padding: 15,
    borderRadius: 19,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  fieldLabel: { color: colors.ink, fontSize: 13, fontWeight: "700", marginBottom: 9 },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  input: {
    flex: 1,
    minWidth: 0,
    height: 48,
    paddingHorizontal: 13,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.ink,
    fontSize: 14,
    backgroundColor: "#FBFCFA",
  },
  addButton: {
    height: 48,
    paddingHorizontal: 12,
    borderRadius: 13,
    backgroundColor: colors.green,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  addButtonText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  fieldHint: { color: colors.muted, fontSize: 11, marginTop: 9 },
  errorRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 9 },
  errorText: { color: colors.red, fontSize: 11, fontWeight: "600" },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 23,
    marginBottom: 11,
  },
  sectionTitle: { color: colors.ink, fontSize: 18, fontWeight: "800" },
  sectionHint: { color: colors.muted, fontSize: 10, marginTop: 3 },
  clearButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: colors.redLight,
  },
  clearButtonText: { color: colors.red, fontSize: 10, fontWeight: "700" },
  guestCard: {
    minHeight: 74,
    flexDirection: "row",
    alignItems: "center",
    padding: 11,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  guestCardArrived: { backgroundColor: "#F5FAF6", borderColor: colors.greenBorder },
  guestInfo: { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EEF1ED",
  },
  avatarArrived: { backgroundColor: colors.greenLight },
  avatarText: { color: colors.green, fontSize: 16, fontWeight: "800" },
  guestCopy: { flex: 1, minWidth: 0 },
  guestName: { color: colors.ink, fontSize: 14, fontWeight: "700" },
  guestNameArrived: { color: colors.green, textDecorationLine: "line-through" },
  statusRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 5 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#A7B1A9" },
  statusDotArrived: { backgroundColor: colors.green },
  statusText: { color: colors.muted, fontSize: 10, fontWeight: "600" },
  statusTextArrived: { color: colors.green },
  iconButton: {
    width: 37,
    height: 37,
    marginLeft: 7,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: colors.greenLight,
  },
  iconButtonArrived: { backgroundColor: colors.green },
  deleteButton: {
    width: 37,
    height: 37,
    marginLeft: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: colors.redLight,
  },
  pressed: { opacity: 0.68 },
  rowGap: { height: 9 },
  emptyCard: {
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 16,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: "dashed",
    backgroundColor: "#FBFCFA",
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.greenLight,
    marginBottom: 11,
  },
  emptyTitle: { color: colors.ink, fontSize: 14, fontWeight: "800" },
  emptyText: { color: colors.muted, fontSize: 11, textAlign: "center", marginTop: 5 },
});
