import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function index() {
  return (
    <ScrollView className="flex-1 bg-gray-100 px-5 pt-6">
      <SafeAreaView>

      {/* Header */}
      <View className="flex-row justify-between items-center mb-6">
        <Text className="text-2xl font-bold text-gray-800">Dashboard</Text>
        <TouchableOpacity className="bg-blue-600 p-3 rounded-full">
          <Ionicons name="person" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Stat Cards */}
      <View className="flex-row justify-between mb-4">
        <View className="w-[48%] bg-white rounded-2xl p-5 shadow">
          <Text className="text-gray-500 text-sm">Total Customers</Text>
          <Text className="text-3xl font-bold mt-2">1,250</Text>
        </View>

        <View className="w-[48%] bg-white rounded-2xl p-5 shadow">
          <Text className="text-gray-500 text-sm">Service Providers</Text>
          <Text className="text-3xl font-bold mt-2">430</Text>
        </View>
      </View>

      <View className="flex-row justify-between mb-4">
        <View className="w-[48%] bg-white rounded-2xl p-5 shadow">
          <Text className="text-gray-500 text-sm">Completed Jobs</Text>
          <Text className="text-3xl font-bold mt-2">890</Text>
        </View>

        <View className="w-[48%] bg-white rounded-2xl p-5 shadow">
          <Text className="text-gray-500 text-sm">Pending Jobs</Text>
          <Text className="text-3xl font-bold mt-2">35</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text className="text-lg font-semibold text-gray-700 mt-4 mb-3">
        Quick Actions
      </Text>

      <View className="flex-row flex-wrap justify-between">

        {[
          { name: "Users", icon: "people", color: "#3b82f6" },
          { name: "Providers", icon: "briefcase", color: "#10b981" },
          { name: "Jobs", icon: "construct", color: "#f59e0b" },
          { name: "Reports", icon: "bar-chart", color: "#ef4444" },
        ].map((item, index) => (
          <TouchableOpacity
            key={index}
            className="w-[48%] bg-white rounded-2xl p-5 mb-4 shadow items-center"
          >
            <View
              className="w-14 h-14 rounded-2xl justify-center items-center mb-3"
              style={{ backgroundColor: item.color }}
            >
              <Ionicons name={item.icon} size={26} color="white" />
            </View>

            <Text className="text-base font-medium text-gray-700">
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}

      </View>

      {/* Recent Activities */}
      <Text className="text-lg font-semibold text-gray-700 mt-4 mb-3">
        Recent Activities
      </Text>

      <View className="bg-white rounded-2xl p-4 shadow mb-10">
        {[
          "New customer registered",
          "Service provider approved",
          "Job #232 completed",
          "Payment received"
        ].map((activity, index) => (
          <View
            key={index}
            className="py-3 border-b border-gray-200"
          >
            <Text className="text-gray-700">{activity}</Text>
          </View>
        ))}

        <TouchableOpacity className="py-3 items-center">
          <Text className="text-blue-600 font-semibold">View All</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
    </ScrollView>
  );
}
