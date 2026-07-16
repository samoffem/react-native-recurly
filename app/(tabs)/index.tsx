import ListHeading from "@/components/ListHeading";
import SubscriptionCard from "@/components/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import { HOME_BALANCE, HOME_SUBSCRIPTIONS, HOME_USER, UPCOMING_SUBSCRIPTIONS } from "@/constants/data";
import { icons } from "@/constants/icons";
import images from "@/constants/images";
import { formatCurrency } from "@/lib/utils";
import dayjs from "dayjs";
import { styled } from "nativewind";
import { useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

import { SafeAreaView as RNView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNView)

export default function App() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<string | null>(null)
  return (
    <SafeAreaView className="flex-1 bg-background p-5">

      <FlatList
        data={HOME_SUBSCRIPTIONS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <>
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

            <View className="mb-5">
              <ListHeading title='Upcoming' />
              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text>No upcoming renewals yet</Text>}
                renderItem={({ item }) => (
                  <UpcomingSubscriptionCard {...item} />
                )}
              />

            </View>
            <ListHeading title='All Subscription' />

          </>
        )}
        renderItem={({ item }) => (
          <SubscriptionCard
            {...item}
            expanded={expandedSubscriptionId === item.id}
            onPress={() => setExpandedSubscriptionId(prev => (prev === item.id ? null : item.id))}

          />
        )}
        extraData={expandedSubscriptionId}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text className="home-empty-state">No subscription yet</Text>}
        //ItemSeparatorComponent={() => <View className="h-4" />}
        contentContainerClassName="gap-4 pb-30"

      />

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