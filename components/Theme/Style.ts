import { StyleSheet } from "react-native";
import { Colors } from "./color";

export const Style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    padding: 10,
  },
  flexCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: "contain",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: Colors.secondary,
  },
  titleBig: {
    fontSize: 30,
    fontWeight: "bold",
    color: Colors.secondary,
    marginTop: 10,
  },
  textCenter: {
    textAlign: "center",
  },
  retakeButton: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.buttonColor,
    marginTop: 20,
  },
  retakeButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.buttonColor,
    textAlign: "center",
  },
});
