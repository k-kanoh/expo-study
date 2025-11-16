import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-900">
      <Text className="text-white text-4xl font-bold mb-8">Hello Expo!</Text>
      <TouchableOpacity
        className="bg-blue-500 px-8 py-4 rounded-lg"
        onPress={() => Alert.alert("ありがとう")}
      >
        <Text className="text-white text-lg font-semibold">タップしてね</Text>
      </TouchableOpacity>
    </View>
  );
}
