import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Animated, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Style } from "../Theme/Style";
import Primary from "../ui/Primary";

const Welcome = () => {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Start animations when component mounts
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={Style.container}>
      <View style={Style.flexCenter}>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <Image
            source={require("@/assets/images/qm-logo.png")}
            style={Style.image}
          />
        </Animated.View>
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <View>
            <Text style={[Style.title, Style.textCenter]}>Welcome to </Text>
            <Text style={[Style.titleBig, Style.textCenter]}>Quiz Master</Text>

            <Primary title="Get Started" onPress={() => router.push("/quiz")} />
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

export default Welcome;
