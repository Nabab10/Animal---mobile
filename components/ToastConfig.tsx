import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Toast from 'react-native-toast-message';

const toastConfig = {
  success: ({ text1, text2 }: any) => (
    <View style={[styles.toast, styles.successToast]}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="check-circle" size={24} color="#10b981" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{text1}</Text>
        {text2 && <Text style={styles.description}>{text2}</Text>}
      </View>
    </View>
  ),
  error: ({ text1, text2 }: any) => (
    <View style={[styles.toast, styles.errorToast]}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="error" size={24} color="#ef4444" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{text1}</Text>
        {text2 && <Text style={styles.description}>{text2}</Text>}
      </View>
    </View>
  ),
  warning: ({ text1, text2 }: any) => (
    <View style={[styles.toast, styles.warningToast]}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="warning" size={24} color="#f59e0b" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{text1}</Text>
        {text2 && <Text style={styles.description}>{text2}</Text>}
      </View>
    </View>
  ),
  info: ({ text1, text2 }: any) => (
    <View style={[styles.toast, styles.infoToast]}>
      <View style={styles.iconContainer}>
        <MaterialIcons name="info" size={24} color="#3b82f6" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{text1}</Text>
        {text2 && <Text style={styles.description}>{text2}</Text>}
      </View>
    </View>
  ),
};

const styles = StyleSheet.create({
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginHorizontal: 16,
    minHeight: 60,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  successToast: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  errorToast: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 4,
    borderLeftColor: '#ef4444',
  },
  warningToast: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b',
  },
  infoToast: {
    backgroundColor: '#ffffff',
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
});

export default toastConfig;

