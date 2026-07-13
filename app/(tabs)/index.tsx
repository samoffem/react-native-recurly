import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import { HOME_BALANCE, HOME_USER, UPCOMING_SUBSCRIPTIONS } from "@/constants/data";
import { icons } from "@/constants/icons";
import images from "@/constants/images";
import { formatCurrency } from "@/lib/utils";
import dayjs from "dayjs";
import { styled } from "nativewind";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

import { SafeAreaView as RNView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNView)

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">

      <View className="home-header">
        <View className="home-user">
          <Image source={images.avatar} className="home-avatar" />
          <Text className="home-user-name">{HOME_USER.name}</Text>
        </View>
        <View
          style={styles.imageWrapper}
        //className="size-10 rounded-full items-center justify-center border-2 border-gray-300"
        >
          <Image source={icons.add} className="home-add-icon" />
        </View>

      </View>

      <View className="home-balance-card">
        <Text className="home-balance-label">Balance</Text>

        <View className="home-balance-row">
          <Text className="home-balance-amount">{formatCurrency(HOME_BALANCE.amount)}</Text>
          <Text className="home-balance-date">
            {dayjs(HOME_BALANCE.nextRenewalDate).format('MM/DD')}
          </Text>
        </View>

      </View>

      <View>
        <ListHeading title='Upcoming' />
        <FlatList
          data={UPCOMING_SUBSCRIPTIONS}
          renderItem={({ item }) => (
            <UpcomingSubscriptionCard {...item} />
          )}

        />

      </View>
      <View>
        <ListHeading title='All Subscription' />
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  imageWrapper: {
    width: 35,
    height: 35,
    borderRadius: '50%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'gray'
  }
})