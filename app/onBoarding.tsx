import OnBoarding from "@/components/OnBoarding";
import React from "react";
import { StyleSheet, View } from "react-native";

const onBoarding = () => {
  return (
    <View style={styles.Container}>
      <OnBoarding />
    </View>
  );
};

export default onBoarding;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
