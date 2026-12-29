import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// HELPBRIDGE COLOURS
const GREEN = "#36594B";
const CREAM = "#F7F3E9";
const SAGE = "#A8BFA5";
const WHITE = "#FFFFFF";
const TERRACOTTA = "#C98270";
const GOLD = "#E5C58D";
const DARK = "#26352D";

const campaigns = [
  {
    id: "1",
    title: "Education for Every Child",
    category: "Education",
    icon: "📚",
    description:
      "Help children access books, school supplies and learning opportunities.",
    goal: 50000,
    raised: 28000,
  },
  {
    id: "2",
    title: "Food for Everyone",
    category: "Food",
    icon: "🍲",
    description: "Support nutritious meals for families in need.",
    goal: 30000,
    raised: 18000,
  },
  {
    id: "3",
    title: "Community Healthcare",
    category: "Healthcare",
    icon: "🏥",
    description:
      "Help communities access essential healthcare resources.",
    goal: 75000,
    raised: 42000,
  },
  {
    id: "4",
    title: "Emergency Family Support",
    category: "Emergency",
    icon: "🫶",
    description:
      "Support families facing urgent essential needs.",
    goal: 40000,
    raised: 12000,
  },
];

export default function Index() {
  const [page, setPage] = useState("splash");
  const [role, setRole] = useState("");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(campaigns[0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage("welcome");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const goBack = () => setPage("home");

  const Button = ({
    title,
    onPress,
    outline = false,
  }: {
    title: string;
    onPress: () => void;
    outline?: boolean;
  }) => (
    <TouchableOpacity
      style={[
        styles.button,
        outline && styles.outlineButton,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text
        style={[
          styles.buttonText,
          outline && styles.outlineText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  const Header = ({ title }: { title: string }) => (
    <View style={styles.header}>
      <TouchableOpacity onPress={goBack}>
        <Text style={styles.back}>‹ Back</Text>
      </TouchableOpacity>

      <Text style={styles.headerBrand}>{title}</Text>

      <View style={{ width: 45 }} />
    </View>
  );

  // SPLASH SCREEN
  if (page === "splash") {
    return (
      <SafeAreaView style={styles.splash}>
        <StatusBar backgroundColor={GREEN} barStyle="light-content" />

        <Text style={styles.splashIcon}>♡</Text>
        <Text style={styles.splashTitle}>HELPBRIDGE</Text>

        <Text style={styles.splashTagline}>
          A little kindness can change someone's world.
        </Text>

        <Text style={styles.splashFooter}>
          TOGETHER, WE CAN MAKE A DIFFERENCE
        </Text>
      </SafeAreaView>
    );
  }

  // WELCOME SCREEN
  if (page === "welcome") {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={GREEN} barStyle="light-content" />

        <View style={styles.centerPage}>
          <Text style={styles.topLabel}>WELCOME TO</Text>
          <Text style={styles.brand}>HELPBRIDGE</Text>

          <View style={styles.welcomeArt}>
            <Text style={{ fontSize: 48 }}>🌱 🤝 💚</Text>
          </View>

          <Text style={styles.heading}>
            A little kindness{"\n"}can change a world.
          </Text>

          <Text style={styles.description}>
            Connect with people, support meaningful causes
            and become part of a community that cares.
          </Text>

          <Button
            title="Get Started →"
            onPress={() => setPage("choose")}
          />

          <Text style={styles.footer}>
            Small acts. Big impact.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // CHOOSE YOUR PATH
  if (page === "choose") {
    const paths = [
      {
        name: "Donor",
        icon: "💚",
        desc: "Support campaigns and make a difference.",
      },
      {
        name: "Volunteer",
        icon: "🤝",
        desc: "Share your time and skills.",
      },
      {
        name: "NGO",
        icon: "🌿",
        desc: "Connect with supporters and publish needs.",
      },
      {
        name: "Get Support",
        icon: "🫶",
        desc: "Find help and community resources.",
      },
       
    ];

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.topLabel}>
            YOUR JOURNEY STARTS HERE
          </Text>

          <Text style={styles.heading}>Choose your path</Text>

          <Text style={styles.description}>
            How would you like to make a difference today?
          </Text>

          {paths.map((item) => (
            <TouchableOpacity
              key={item.name}
              style={[
                styles.pathCard,
                role === item.name && styles.selectedCard,
              ]}
              onPress={() => setRole(item.name)}
            >
              <Text style={styles.pathIcon}>{item.icon}</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.pathTitle}>{item.name}</Text>
                <Text style={styles.pathDesc}>{item.desc}</Text>
              </View>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}

          <Button
            title="Continue →"
            onPress={() => {
              if (role) setPage("home");
            }}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // HOME SCREEN
  if (page === "home") {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.topLabel}>
            HELPBRIDGE COMMUNITY
          </Text>

          <Text style={styles.heading}>
            Hello, {role || "there"}!
          </Text>

          <Text style={styles.description}>
            Every little action creates a brighter tomorrow.
          </Text>

          <View style={styles.banner}>
            <Text style={styles.bannerTitle}>
              Kindness starts here.
            </Text>

            <Text style={styles.bannerDesc}>
              Discover needs, connect with people and make an impact.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>
            Explore HELPBRIDGE
          </Text>

          {[
            "Explore Needs",
            "Give Supplies",
            "Volunteer Opportunities",
            "Get Support",
            "My Activity",
            "NGO Workspace",
          ].map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.menuCard}
              onPress={() => setPage(item)}
            >
              <Text style={styles.menuText}>{item}</Text>
              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.footer}>
            Founded and Designed by Filisha
          </Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // EXPLORE NEEDS
  if (page === "Explore Needs") {
    const filtered = campaigns.filter(
      (item) =>
        (category === "All" || item.category === category) &&
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

        <Header title="Explore Needs" />

        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>Explore Needs</Text>

          <Text style={styles.description}>
            Find a cause that matters to you.
          </Text>

          <TextInput
            style={styles.search}
            placeholder="⌕ Search campaigns..."
            placeholderTextColor="#899187"
            value={search}
            onChangeText={setSearch}
          />

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginBottom: 20 }}
          >
            {[
              "All",
              "Education",
              "Food",
              "Healthcare",
              "Emergency",
            ].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => setCategory(item)}
                style={[
                  styles.chip,
                  category === item && styles.activeChip,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    category === item && styles.activeChipText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {filtered.map((item) => (
            <View key={item.id} style={styles.campaignCard}>
              <View style={styles.campaignArt}>
                <Text style={{ fontSize: 55 }}>{item.icon}</Text>
              </View>

              <View style={{ padding: 17 }}>
                <Text style={styles.categoryLabel}>
                  {item.category.toUpperCase()}
                </Text>

                <Text style={styles.campaignTitle}>
                  {item.title}
                </Text>

                <Text style={styles.campaignDesc}>
                  {item.description}
                </Text>

                <Text style={styles.progressText}>
                  Raised ₹{item.raised.toLocaleString("en-IN")}
                  {" · "}
                  Goal ₹{item.goal.toLocaleString("en-IN")}
                </Text>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${
                          (item.raised / item.goal) * 100
                        }%`,
                      },
                    ]}
                  />
                </View>

                <Button
                  title="View Details →"
                  onPress={() => {
                    setSelected(item);
                    setPage("Campaign Details");
                  }}
                />
              </View>
            </View>
          ))}

          {filtered.length === 0 && (
            <Text style={styles.description}>
              No campaigns found. Try another search.
            </Text>
          )}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // CAMPAIGN DETAILS
  if (page === "Campaign Details") {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

        <Header title="Campaign Details" />

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.detailArt}>
            <Text style={{ fontSize: 75 }}>{selected.icon}</Text>
          </View>

          <Text style={styles.categoryLabel}>
            {selected.category.toUpperCase()}
          </Text>

          <Text style={styles.heading}>{selected.title}</Text>

          <Text style={styles.description}>
            {selected.description}
          </Text>

          <View style={styles.detailBox}>
            <Text style={styles.detailLabel}>Amount raised</Text>

            <Text style={styles.detailAmount}>
              ₹{selected.raised.toLocaleString("en-IN")}
            </Text>

            <Text style={styles.detailLabel}>
              Campaign goal: ₹{selected.goal.toLocaleString("en-IN")}
            </Text>
          </View>

          <Button
            title="Support this campaign"
            onPress={() => setPage("Donation Amount")}
          />

          <Button
            title="Back to Explore Needs"
            outline
            onPress={() => setPage("Explore Needs")}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  // DONATION AMOUNT DEMO
  if (page === "Donation Amount") {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

        <Header title="Donation" />

        <View style={styles.content}>
          <Text style={styles.heading}>Donation Amount</Text>

          <Text style={styles.description}>
            You've selected {selected.title}.
          </Text>

          <Text style={styles.description}>
            This is a demonstration screen. Payment processing
            is not connected yet.
          </Text>

          <Button
            title="Back to Campaign"
            onPress={() => setPage("Campaign Details")}
          />
        </View>
      </SafeAreaView>
    );
  }

  // OTHER SECTIONS
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={CREAM} barStyle="dark-content" />

      <Header title={page} />

      <View style={styles.centerPage}>
        <Text style={styles.heading}>{page}</Text>

        <Text style={styles.description}>
          This section will be developed in the next step.
        </Text>

        <Button title="Back to Home" onPress={goBack} />
      </View>
    </SafeAreaView>
  );
}

// STYLES
const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: GREEN,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  splashIcon: {
    color: CREAM,
    fontSize: 75,
    marginBottom: 15,
  },
  splashTitle: {
    color: CREAM,
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 4,
  },
  splashTagline: {
    color: "#E4E8DC",
    fontSize: 13,
    textAlign: "center",
    marginTop: 14,
  },
  splashFooter: {
    color: SAGE,
    fontSize: 9,
    letterSpacing: 2,
    position: "absolute",
    bottom: 45,
  },
  container: {
    flex: 1,
    backgroundColor: CREAM,
  },
  centerPage: {
    flex: 1,
    justifyContent: "center",
    padding: 26,
  },
  content: {
    padding: 24,
    paddingBottom: 45,
  },
  topLabel: {
    color: GREEN,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 12,
  },
  brand: {
    color: GREEN,
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 3,
  },
  heading: {
    color: GREEN,
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 39,
    marginTop: 12,
    marginBottom: 12,
  },
  description: {
    color: "#69756A",
    fontSize: 14,
    lineHeight: 23,
    marginBottom: 22,
  },
  welcomeArt: {
    height: 170,
    backgroundColor: "#E8EDE2",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 28,
  },
  button: {
    backgroundColor: GREEN,
    padding: 17,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: WHITE,
    fontSize: 15,
    fontWeight: "700",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: GREEN,
  },
  outlineText: {
    color: GREEN,
  },
  footer: {
    color: "#899187",
    fontSize: 11,
    textAlign: "center",
    marginTop: 25,
  },
  pathCard: {
    backgroundColor: WHITE,
    borderRadius: 16,
    padding: 17,
    marginBottom: 13,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E6E8DF",
  },
  selectedCard: {
    borderColor: GREEN,
    borderWidth: 2,
    backgroundColor: "#EDF2E9",
  },
  pathIcon: {
    fontSize: 29,
    marginRight: 15,
  },
  pathTitle: {
    color: GREEN,
    fontSize: 16,
    fontWeight: "700",
  },
  pathDesc: {
    color: "#788078",
    fontSize: 11,
    marginTop: 5,
  },
  arrow: {
    color: GREEN,
    fontSize: 25,
  },
  banner: {
    backgroundColor: GREEN,
    padding: 24,
    borderRadius: 20,
    marginVertical: 20,
  },
  bannerTitle: {
    color: CREAM,
    fontSize: 23,
    fontWeight: "800",
  },
  bannerDesc: {
    color: "#E1E9DC",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 10,
  },
  sectionTitle: {
    color: GREEN,
    fontSize: 19,
    fontWeight: "800",
    marginVertical: 15,
  },
  menuCard: {
    backgroundColor: WHITE,
    borderRadius: 14,
    padding: 18,
    marginBottom: 11,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  menuText: {
    color: GREEN,
    fontWeight: "700",
    fontSize: 14,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  back: {
    color: GREEN,
    fontSize: 15,
    fontWeight: "600",
  },
  headerBrand: {
    color: GREEN,
    fontSize: 15,
    fontWeight: "800",
  },
  search: {
    backgroundColor: WHITE,
    borderRadius: 13,
    padding: 15,
    fontSize: 14,
    marginBottom: 18,
    color: GREEN,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 22,
    backgroundColor: WHITE,
    marginRight: 8,
  },
  activeChip: {
    backgroundColor: GREEN,
  },
  chipText: {
    color: GREEN,
    fontSize: 12,
    fontWeight: "600",
  },
  activeChipText: {
    color: WHITE,
  },
  campaignCard: {
    backgroundColor: WHITE,
    borderRadius: 19,
    marginBottom: 22,
    overflow: "hidden",
  },
  campaignArt: {
    height: 145,
    backgroundColor: "#E8EDE2",
    justifyContent: "center",
    alignItems: "center",
  },
  categoryLabel: {
    color: TERRACOTTA,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  campaignTitle: {
    color: GREEN,
    fontSize: 19,
    fontWeight: "800",
    marginBottom: 8,
  },
  campaignDesc: {
    color: "#69756A",
    fontSize: 13,
    lineHeight: 20,
  },
  progressText: {
    color: GREEN,
    fontSize: 12,
    fontWeight: "600",
    marginTop: 17,
  },
  progressTrack: {
    height: 7,
    backgroundColor: "#E8EDE2",
    borderRadius: 5,
    marginTop: 9,
    overflow: "hidden",
  },
  progressFill: {
    height: 7,
    backgroundColor: GREEN,
    borderRadius: 5,
  },
  detailArt: {
    height: 200,
    backgroundColor: "#E8EDE2",
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 22,
  },
  detailBox: {
    backgroundColor: WHITE,
    padding: 20,
    borderRadius: 16,
    marginVertical: 15,
  },
  detailLabel: {
    color: "#69756A",
    fontSize: 13,
  },
  detailAmount: {
    color: GREEN,
    fontSize: 26,
    fontWeight: "800",
    marginVertical: 8,
  },
});