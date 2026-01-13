import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Image, StyleSheet, View } from "react-native";

const IndexScreen = () => {
  return (
    <LinearGradient
      colors={["#FF6B35", "#6B4CE6", "#0000"]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Image
          source={require("../assets/appImgs/logo.png")}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="App logo"
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#3a1c3dff",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 350,
    height: 350,
    marginBottom: 12,
  },
});

export default IndexScreen;
