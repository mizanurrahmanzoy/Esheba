import { View, Text, TouchableOpacity, Image } from "react-native";

export default function WelcomeScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      
      {/* Logo */}
      <Image
        source={require("../assets/logo.png")} // optional
        className="w-50 h-50 mb-5"
        resizeMode="contain"
      />

      {/* Title */}
      <Text className="text-4xl font-bold text-gray-800 text-center">
        Welcome to ESheba
      </Text>

      {/* Subtitle */}
      <Text className="text-lg text-gray-500 text-center mt-4 px-4">
        Fixian services at your fingertips — fast, trusted and reliable.
      </Text>

      {/* Button */}
      <TouchableOpacity
        className="mt-10 bg-blue-600 px-7 py-3 rounded-2xl"
        onPress={onContinue}
      >
        <Text className="text-white text-xl font-semibold">
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
}
