import { Pressable, StyleSheet, Text } from "react-native";


 

export const ActionButton = ({active, onPress, display}) => {
    return (
        <Pressable
            
            style={active ? [styles.contextButtonText, styles.contextButtonActive] : null}
            onPress={onPress}
        >
            <Text style={styles.contextButtonText}>
                {display}
            </Text>
        </Pressable>


    )
}

const styles = StyleSheet.create({
  

  contextButtonText: {
    color: "#fff",
    fontSize: 12.5,
    padding: 8
  },
  contextButtonActive: {
    backgroundColor: "#144480",
    borderRadius: 8,
  },



});