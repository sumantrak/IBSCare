import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';

export default function InsightsScreen() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const response = await fetch('http://localhost:8000/v1/recommendations/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({}),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setInsights(data);
    } catch (error) {
      console.error('Error fetching insights:', error);
      // Use fallback mock data if API fails
      const mockInsights = {
        summary: "Educational insights based on your recent logs.",
        insights: [
          {
            title: "Recent Activity",
            detail: "You have logged 3 stool entries in the last 7 days.",
            evidence: { log_ids: ["stool1"], date_range: "last 7 days" }
          }
        ],
        suggestions: [
          {
            title: "Consider Fiber Intake",
            detail: "Low Bristol scores may indicate low fiber. Try adding more fruits and vegetables.",
            category: "diet",
            confidence: 0.7
          },
          {
            title: "Discuss with Clinician",
            detail: "If symptoms persist, consider discussing with a healthcare provider.",
            category: "questions_for_clinician",
            confidence: 0.8
          }
        ],
        treatment_recommendations: [
          {
            treatment_name: "Increase Fiber Intake",
            reason: "May help normalize stool consistency",
            confidence: 0.7
          },
          {
            treatment_name: "Increase Water Intake",
            reason: "May help solidify stools",
            confidence: 0.6
          }
        ],
        safety: { level: "none", message: "" }
      };
      setInsights(mockInsights);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (!insights) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Insights</Text>
        <Text style={styles.errorText}>Unable to load insights</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Insights & Recommendations</Text>

      {/* Safety Alert */}
      {insights.safety?.level === 'urgent' && (
        <View style={[styles.card, styles.urgentCard]}>
          <Text style={styles.urgentTitle}>⚠️ Alert</Text>
          <Text style={styles.urgentText}>{insights.safety.message}</Text>
        </View>
      )}

      {/* Summary */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Summary</Text>
        <Text style={styles.cardText}>{insights.summary}</Text>
      </View>

      {/* Insights */}
      {insights.insights?.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>📊 Your Activity</Text>
          {insights.insights.map((insight, idx) => (
            <View key={idx} style={styles.card}>
              <Text style={styles.cardTitle}>{insight.title}</Text>
              <Text style={styles.cardText}>{insight.detail}</Text>
            </View>
          ))}
        </>
      )}

      {/* Treatment Recommendations */}
      {insights.treatment_recommendations?.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>💊 Recommended Treatments</Text>
          {insights.treatment_recommendations.map((treatment, idx) => (
            <View key={idx} style={[styles.card, styles.treatmentCard]}>
              <View style={styles.treatmentHeader}>
                <Text style={styles.treatmentName}>{treatment.treatment_name}</Text>
                <Text style={styles.confidence}>
                  {Math.round(treatment.confidence * 100)}% fit
                </Text>
              </View>
              <Text style={styles.treatmentReason}>{treatment.reason}</Text>
            </View>
          ))}
        </>
      )}

      {/* Suggestions */}
      {insights.suggestions?.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>💡 Suggestions</Text>
          {insights.suggestions.map((suggestion, idx) => (
            <View key={idx} style={styles.card}>
              <View style={styles.suggestionHeader}>
                <Text style={styles.cardTitle}>{suggestion.title}</Text>
                <Text style={styles.category}>{suggestion.category}</Text>
              </View>
              <Text style={styles.cardText}>{suggestion.detail}</Text>
            </View>
          ))}
        </>
      )}

      <Text style={styles.disclaimer}>
        This app provides educational suggestions only and is not a substitute for professional medical advice.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  urgentCard: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  urgentTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C62828',
    marginBottom: 8,
  },
  urgentText: {
    fontSize: 16,
    color: '#C62828',
    lineHeight: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#333',
  },
  treatmentCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#FF9500',
    backgroundColor: '#FFF8E1',
  },
  treatmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  treatmentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  confidence: {
    fontSize: 12,
    backgroundColor: '#FF9500',
    color: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontWeight: 'bold',
  },
  treatmentReason: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
  },
  suggestionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  category: {
    fontSize: 11,
    backgroundColor: '#E3F2FD',
    color: '#1976D2',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontWeight: '600',
  },
  errorText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  disclaimer: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 20,
    marginBottom: 20,
  },
});