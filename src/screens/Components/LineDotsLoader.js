import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import PropTypes from 'prop-types';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const LineDotsLoader = ({ color = '#1e90ff', size = 10, dotsNumber = 5, betweenSpace = 5 }) => {
  const screenWidth = Dimensions.get('window').width;
  const [circlesX, setCirclesX] = useState([]);
  const beginX = useRef([]);
  const centerX = useRef([]);
  const destX = useRef([]);
  const unmounted = useRef(false);

  useEffect(() => {
    const midX =
      screenWidth / 2 + (size * dotsNumber + betweenSpace * (dotsNumber - 1)) / 2 - size / 2;

    const initialCirclesX = [];
    beginX.current = [];
    centerX.current = [];
    destX.current = [];
    
    for (let i = 0; i < dotsNumber; i++) {
      const beginXValue = -size / 2 - (size + betweenSpace) * i;
      initialCirclesX.push(new Animated.Value(beginXValue));
      beginX.current.push(beginXValue);
      centerX.current.push(midX - i * (size + betweenSpace));
      destX.current.push(screenWidth + size / 2 + i * (size + betweenSpace));
    }
    
    setCirclesX(initialCirclesX);
    
    return () => {
      unmounted.current = true;
    };
  }, [screenWidth, size, dotsNumber, betweenSpace]);

  useEffect(() => {
    const animation = () => {
      circlesX.forEach((item, i) => {
        Animated.sequence([
          Animated.timing(circlesX[i], {
            toValue: centerX.current[i],
            duration: 600,
            delay: i * 50,
            useNativeDriver: false,
          }),
          Animated.timing(circlesX[i], {
            toValue: centerX.current[i],
            duration: 600,
            delay: 300,
            useNativeDriver: false,
          }),
          Animated.timing(circlesX[i], {
            toValue: destX.current[i],
            duration: 600,
            delay: i * 50,
            useNativeDriver: false,
          }),
        ]).start(() => {
          if (i === dotsNumber - 1) {
            for (let idx in circlesX) {
              circlesX[idx].setValue(beginX.current[idx]);
            }
            if (!unmounted.current) {
              animation();
            }
          }
        });
      });
    };
    
    animation();
  }, [circlesX, dotsNumber]);

  return (
    <Svg width={screenWidth} height={size}>
      {circlesX?.map((item, i) => (
        <AnimatedCircle key={i} cx={item} cy={size / 2} r={size / 2} fill={color} />
      ))}
    </Svg>
  );
};

LineDotsLoader.propTypes = {
  color: PropTypes.string,
  size: PropTypes.number,
  dotsNumber: PropTypes.number,
  betweenSpace: PropTypes.number,
};

export default LineDotsLoader;
