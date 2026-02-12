import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

type Props = {
  title: string;
  showAddBtn?: boolean;
  onAddPress?: () => void;
  isGift?: boolean;
};

export default function HeaderComponent({
  title = "",
  showAddBtn = true,
  onAddPress = () => {},
}: Props) {

  return (
    <View style={styles.container}>

      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      {showAddBtn && (
        <TouchableOpacity onPress={onAddPress} style={styles.addBtn}>
          <Text style={styles.addIcon}>＋</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // container: {
  //   height: 70,
  //   flexDirection: "row",
  //   alignItems: "center",
  //   justifyContent: "center",
  //   position: "relative",
  // },

  // center: {
  //   alignItems: "center",
  //   justifyContent: "center",
  //   flex: 1,
  // },
  // menuBtn: {
  //   position: "absolute",
  //   left: 22,
  //   top: "50%",
  //   transform: [{ translateY: -15 }],
  //   height: 36,
  //   width: 36,
  //   borderRadius: 36,
  //   borderWidth: 1,
  //   borderColor: colors.borderGoldSolid,
  //   backgroundColor: colors.backgroundCardSecondary,
  //   justifyContent: "center",
  //   alignItems: "center",
  //   zIndex: 1,
  // },
  // menuIcon: {
  //   color: colors.textPrimary,
  //   fontSize: 18,
  //   fontWeight: "400",
  //   lineHeight: 18,
  // },
  // title: {
  //   color: colors.textPrimary,
  //   fontSize: 22,
  //   fontWeight: "800",
  //   fontFamily: "Poppins",
  //   textTransform: "uppercase",
  //   letterSpacing: 1.2,
  // },

  // addBtn: {
  //   position: "absolute",
  //   right: 22,
  //   top: "50%",
  //   transform: [{ translateY: -15 }],
  //   height: 36,
  //   width: 36,
  //   borderRadius: 36,
  //   borderWidth: 1,
  //   borderColor: colors.borderGoldSolid,
  //   backgroundColor: colors.backgroundCardSecondary,
  //   justifyContent: "center",
  //   alignItems: "center",
  // },
  // addIcon: {
  //   color: colors.textPrimary,
  //   fontSize: 22,
  //   fontWeight: "400",
  //   lineHeight: 22,
  // },

  // giftBtn: {
  //   position: "absolute",
  //   left: 22,
  //   top: "50%",
  //   transform: [{ translateY: -16 }],
  //   height: 36,
  //   width: 36,
  //   borderRadius: 36,
  //   borderWidth: 1,
  //   borderColor: colors.borderGoldSolid,
  //   backgroundColor: colors.backgroundCardSecondary,
  //   justifyContent: "center",
  //   alignItems: "center",
  // },
  // giftText: {
  //   fontSize: 18,
  //   color: colors.textPrimary,
  // },
});
