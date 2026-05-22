import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView, SafeAreaView, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQS = [
  {
    question: 'How do I cancel my order?',
    answer: 'Orders can be cancelled free of charge within 60 seconds of placement. After this grace period, the kitchen will have already begun hand-rolling your culinary selections, and cancellation fees may apply.',
  },
  {
    question: 'Are deliveries entirely contactless?',
    answer: 'Yes! All deliveries default to complete contactless protocols. Your delivery executive will place your food bag at your doorstep in a sanitized pouch and send a photo notification.',
  },
  {
    question: 'Does the application support deep linking?',
    answer: 'Absolutely! You can open specific restaurant culinary listings directly by launching URL links with the format: foodapp://restaurant/<id>. Try it in your terminal or web console!',
  },
];

export const HelpScreen = ({ navigation }: any) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support Center</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        
        {FAQS.map((faq, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <View key={index} style={styles.faqCard}>
              <TouchableOpacity
                onPress={() => toggleAccordion(index)}
                style={styles.faqQuestionRow}
                activeOpacity={0.7}
              >
                <Text style={styles.faqQuestion}>{faq.question}</Text>
                <Ionicons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={16}
                  color="#FF6C44"
                />
              </TouchableOpacity>
              {isExpanded && (
                <View style={styles.faqAnswerContainer}>
                  <Text style={styles.faqAnswer}>{faq.answer}</Text>
                </View>
              )}
            </View>
          );
        })}

        <Text style={styles.sectionTitle}>Direct Help Channels</Text>
        <TouchableOpacity style={styles.actionCard} activeOpacity={0.85}>
          <View style={styles.actionCircle}>
            <Ionicons name="chatbubbles" size={22} color="#FFFFFF" />
          </View>
          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>Initiate Live Chat</Text>
            <Text style={styles.actionDesc}>Talk to our 24/7 dedicated support team agents</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionCard, { marginTop: 12 }]} activeOpacity={0.85}>
          <View style={[styles.actionCircle, { backgroundColor: '#10B981' }]}>
            <Ionicons name="call" size={22} color="#FFFFFF" />
          </View>
          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>Call Direct Hotline</Text>
            <Text style={styles.actionDesc}>Immediate emergency dispatch assistance</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color="#64748B" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1118',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  content: {
    padding: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 16,
    marginTop: 8,
  },
  faqCard: {
    backgroundColor: '#1E293B',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12,
    overflow: 'hidden',
  },
  faqQuestionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestion: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    flex: 1,
    marginRight: 12,
  },
  faqAnswerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#33415530',
    paddingTop: 12,
  },
  faqAnswer: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  actionCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FF6C44',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionInfo: {
    flex: 1,
    marginLeft: 14,
  },
  actionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  actionDesc: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 2,
  },
});
