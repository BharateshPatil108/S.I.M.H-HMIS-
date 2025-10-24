import React, { useRef, useEffect, useState } from 'react';
import { Text, Image, StyleSheet, TouchableOpacity, View, Animated, useWindowDimensions } from 'react-native';

const QuickLinkCard = ({ group_id, text, onPress }) => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [textWidth, setTextWidth] = useState(0);
  const { width: screenWidth } = useWindowDimensions();

  const groupImages = {
    1: require('../../Asset/images/Perishable.jpg'),
    2: require('../../Asset/images/KitchenCleanlinessReportImg.jpg'),
  };

  useEffect(() => {
    if (textWidth > screenWidth) {
      const scrollDistance = textWidth - screenWidth;
      Animated.loop(
        Animated.sequence([
          Animated.timing(scrollX, {
            toValue: -scrollDistance,
            duration: 5000,
            useNativeDriver: true,
          }),
          Animated.timing(scrollX, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    }
  }, [scrollX, textWidth, screenWidth]);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        <Image source={groupImages[group_id]} style={styles.image} />
        <View style={styles.textContainer}>
          <Text
            style={styles.text}
            onLayout={(event) => {
              const { width } = event.nativeEvent.layout;
              setTextWidth(width);
            }}
            numberOfLines={1}
            ellipsizeMode='tail'
          >
            {text}
          </Text>
          {textWidth > screenWidth && (
            <Animated.Text
              style={[styles.text, { transform: [{ translateX: scrollX }] }]}
            >
              {text}
            </Animated.Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 100,
    height: 120,
    borderRadius: 10,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'scroll',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: 5,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  textContainer: {
    width: '100%',
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
  },
  text: {
    textAlign: 'center',
    color: '#000',
    fontSize: 14,
    width: '100%',
    paddingHorizontal: 5,
  },
});

export default QuickLinkCard;
