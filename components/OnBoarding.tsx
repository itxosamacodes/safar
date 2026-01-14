import React from "react";
import {
  Animated,
  Dimensions,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
const { width, height } = Dimensions.get("screen");
const OnBoarding = () => {
  const translateYimg = new Animated.Value(40);
  Animated.timing(translateYimg, {
    toValue: 0,
    duration: 1000,
    useNativeDriver: true,
    easing: Easing.bounce,
  }).start();
  const Data = [
    {
      img: require(".././assets/onBoarding/w1.jpeg"),
      title: "Apple Watch",
      description: "Series 7 with GPS and Blood Oxygen Sensor",
      price: "$399",
    },
    {
      img: require(".././assets/onBoarding/w2.jpeg"),
      title: "Headphones",
      description: "Wireless over-ear headphones with noise cancellation",
      price: "$199",
    },
    {
      img: require(".././assets/onBoarding/w3.jpeg"),
      title: "AirPods Pro",
      description: "Noise-cancelling wireless earbuds with spatial audio",
      price: "$249",
    },
    {
      img: require(".././assets/onBoarding/w4.jpeg"),
      title: "Smart Watch",
      description: "Fitness tracker with heart rate monitor and GPS",
      price: "$149",
    },
    {
      img: require(".././assets/onBoarding/w5.jpeg"),
      title: "Digital Watch",
      description: "Water-resistant digital watch with LED display",
      price: "$79",
    },
    {
      img: require(".././assets/onBoarding/w6.jpeg"),
      title: "Headphones",
      description: "Wireless over-ear headphones with noise cancellation",
      price: "$199",
    },
  ];

  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled
        snapToAlignment="center"
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16} // update every 16ms for smooth response
      >
        {Data.map((item, index) => (
          <View key={index} style={styles.container}>
            <Animated.Image
              source={item.img}
              style={[
                styles.img,
                { transform: [{ translateY: translateYimg }] },
              ]}
              resizeMode="contain"
            />
            <View style={styles.content}>
              <Text style={styles.titel}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.dotConatiner}>
        {Data.map((_, index) => (
          <View key={index} style={styles.dot}></View>
        ))}
      </View>
    </View>
  );
};

export default OnBoarding;

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  img: {
    flex: 0.6,
    top: 20,
    width: "90%",
  },
  content: {
    top: 20,
    flex: 0.3,
    alignItems: "center",
  },
  titel: {
    fontSize: 20,
    fontWeight: "600",
  },
  description: {
    top: 20,
    fontSize: 16,
  },
  price: {
    top: 40,
    fontSize: 20,
    fontWeight: "600",
  },
  dotConatiner: {
    justifyContent: "center",
    flex: 0.1,
    flexDirection: "row",
    bottom: 150,
    gap: 7,
  },
  dot: {
    width: 12,
    height: 12,
    flexDirection: "row",
    borderRadius: 6,
    backgroundColor: "#ccc",
  },
  activedot: {
    width: 20,
    height: 12,
    flexDirection: "row",
    borderRadius: 6,
    backgroundColor: "#000",
  },
});
