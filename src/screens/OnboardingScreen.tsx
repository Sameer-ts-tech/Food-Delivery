import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Craving Something Delicious?',
    subtitle: 'Discover the best cuisines from top-rated local restaurants delivered straight to your doorstep.',
    icon: 'fast-food',
    color: '#FF6C44',
    bg: '#0E1118',
  },
  {
    id: '2',
    title: 'Ultra-Fast Hot Delivery',
    subtitle: 'Our professional delivery fleet ensures your food arrives piping hot and fresh, exactly as it left the kitchen.',
    icon: 'thunderstorm',
    color: '#FFB03A',
    bg: '#0E1118',
  },
  {
    id: '3',
    title: 'Track Your Feast in Real-Time',
    subtitle: 'Follow your delivery on a live interactive map from the moment your order is accepted to your front door.',
    icon: 'map',
    color: '#10B981',
    bg: '#0E1118',
  },
];

export const OnboardingScreen = ({ navigation }: any) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const handleNext = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    } else {
      // Programmatic navigation: replace Onboarding with Login
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  const activeSlide = SLIDES[currentSlideIndex];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: activeSlide.bg }]}>
      {/* Header Skip Button */}
      <View style={styles.header}>
        {currentSlideIndex < SLIDES.length - 1 ? (
          <TouchableOpacity onPress={handleSkip} activeOpacity={0.7}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        ) : (
          <View />
        )}
      </View>

      {/* Slide Content */}
      <View style={styles.contentContainer}>
        {/* Animated Icon Representation */}
        <View style={[styles.illustrationContainer, { borderColor: activeSlide.color + '22' }]}>
          <View style={[styles.iconWrapper, { backgroundColor: activeSlide.color + '15' }]}>
            <Ionicons name={activeSlide.icon as any} size={100} color={activeSlide.color} />
          </View>
          {/* Subtle Decorative Elements to simulate complex UI */}
          <View style={[styles.decorativeCircle, { top: 20, left: 30, backgroundColor: activeSlide.color + '10' }]} />
          <View style={[styles.decorativeCircle, { bottom: 40, right: 30, backgroundColor: activeSlide.color + '20', width: 40, height: 40 }]} />
        </View>

        {/* Dynamic Titles */}
        <View style={styles.textWrapper}>
          <Text style={styles.title}>{activeSlide.title}</Text>
          <Text style={styles.subtitle}>{activeSlide.subtitle}</Text>
        </View>
      </View>

      {/* Footer controls */}
      <View style={styles.footer}>
        {/* Pagination Dots */}
        <View style={styles.indicatorContainer}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.indicator,
                index === currentSlideIndex
                  ? { backgroundColor: activeSlide.color, width: 28 }
                  : { backgroundColor: '#334155', width: 8 },
              ]}
            />
          ))}
        </View>

        {/* Primary CTA Action Button */}
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.85}
          style={[styles.primaryButton, { backgroundColor: activeSlide.color }]}
        >
          <Text style={styles.primaryButtonText}>
            {currentSlideIndex === SLIDES.length - 1 ? 'Get Started' : 'Next Screen'}
          </Text>
          <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={styles.arrowIcon} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 50,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 24,
  },
  skipText: {
    color: '#94A3B8',
    fontSize: 16,
    fontFamily: 'System',
    fontWeight: '600',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  illustrationContainer: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
    position: 'relative',
  },
  iconWrapper: {
    width: 180,
    height: 180,
    borderRadius: 90,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  decorativeCircle: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  textWrapper: {
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 36,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 12,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    alignItems: 'center',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  indicator: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  primaryButton: {
    width: width - 48,
    height: 58,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  arrowIcon: {
    marginLeft: 8,
  },
});
