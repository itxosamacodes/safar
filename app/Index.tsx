import React from "react";
import { Image, SafeAreaView, StyleSheet, View } from "react-native";

const IndexScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require("../assets/appImgs/logo.png")}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="App logo"
        />
      </View>
    </SafeAreaView>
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
