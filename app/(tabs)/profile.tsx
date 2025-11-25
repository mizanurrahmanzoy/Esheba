import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
    <ScrollView className="flex-1 bg-gray-100">

      {/* Gradient Header */}
      <LinearGradient
        colors={["#3b82f6", "#1e3a8a"]}
        className="h-48 justify-center items-center"
      >
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=5" }}
          className="w-28 h-28 rounded-full border-4 border-white"
        />

        <Text className="text-white text-2xl font-bold mt-3">
          Zoy Rahman
        </Text>
        <Text className="text-blue-200 text-sm">
          Full Stack Developer
        </Text>
      </LinearGradient>

      {/* Stats */}
      <View className="flex-row justify-around bg-white p-4 shadow">
        <View className="items-center">
          <Text className="text-xl font-bold">120</Text>
          <Text className="text-gray-500 text-sm">Jobs</Text>
        </View>
        <View className="items-center">
          <Text className="text-xl font-bold">98%</Text>
          <Text className="text-gray-500 text-sm">Success</Text>
        </View>
        <View className="items-center">
          <Text className="text-xl font-bold">4.8</Text>
          <Text className="text-gray-500 text-sm">Rating</Text>
        </View>
      </View>

      {/* Profile options */}
      <View className="px-6 mt-6 space-y-4">

        {[
          "Account Settings",
          "Payment Methods",
          "Notification Preferences",
          "Support & Help",
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            className="bg-white p-4 rounded-xl shadow flex-row justify-between items-center"
          >
            <Text className="text-lg font-medium">{item}</Text>
            <Text className="text-gray-400">{">"}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity className="bg-red-500 py-4 rounded-xl items-center mt-6 mb-10">
          <Text className="text-white text-lg font-semibold">Logout</Text>
        </TouchableOpacity>

      </View>

    </ScrollView>
    </SafeAreaView>
  );
}
