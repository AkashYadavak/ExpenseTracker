import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { CATEGORIES } from '../categories/categories';
import { CategoryPicker } from '../categories/CategoryPicker';

function ExpenseForm({ onAddExpense }) {
  console.log('Categories: ', CATEGORIES);
  const [merchant, setMerchant] = useState('');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isCategoryPickerVisible, setIsCategoryPickerVisible] = useState(false);

  const [date, setDate] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const cleanMerchant = merchant.trim();

      if (cleanMerchant === '') {
        Alert.alert('Error', 'Merchant name cannot be empty!');
        return;
      }

      const cleanAmount = amount.trim();

      if (cleanAmount === '') {
        Alert.alert('Error', 'Amount cannot be empty!');
        return;
      }

      if (!/^\d+(\.\d{1,2})?$/.test(cleanAmount)) {
        Alert.alert(
          'Error',
          'Enter a valid amount with at most 2 decimal places!',
        );
        return;
      }

      const numericAmount = Number(cleanAmount);

      if (!Number.isFinite(numericAmount)) {
        Alert.alert('Error', 'Amount must be a valid number!');
        return;
      }

      const amountInPaisa = Math.round(numericAmount * 100);

      if (!Number.isSafeInteger(amountInPaisa)) {
        Alert.alert('Error', 'Amount is too large!');
        return;
      }

      if (amountInPaisa < 1) {
        Alert.alert('Error', 'Minimum transaction amount is ₹0.01!');
        return;
      }

      if (categoryId === '') {
        Alert.alert('Error', 'Category cannot be empty!');
        return;
      }

      const transaction = {
        id: Date.now().toString(),
        merchant: cleanMerchant,
        amount: amountInPaisa,
        categoryId: categoryId,
        date: date.trim(),
      };

      onAddExpense(transaction);

      setMerchant('');
      setAmount('');
      setCategoryId('');
      setDate('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectCategoryId = categoryId => {
    setCategoryId(categoryId);
  };

  const onClose = () => {
    setIsCategoryPickerVisible(false);
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Add Transaction</Text>
        <Text style={styles.subtitle}>Record a new expense</Text>
      </View>

      <Text>Merchant name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Amazon, Grocery Store"
        value={merchant}
        onChangeText={text => setMerchant(text)}
      />

      <Text>Amount(₹)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="e.g.450"
        value={amount}
        onChangeText={setAmount}
      />

      <Text>Category</Text>
      <Pressable
        style={styles.input}
        onPress={() => setIsCategoryPickerVisible(true)}
      >
        <Text>
          {CATEGORIES.find(item => item.id === categoryId)?.label ||
            'Select Category'}
        </Text>
      </Pressable>

      <CategoryPicker
        visible={isCategoryPickerVisible}
        onClose={onClose}
        selectedCategoryId={categoryId}
        onSelectCategory={handleSelectCategoryId}
      />

      <Text>Date</Text>
      <TextInput
        style={styles.input}
        placeholder="Select transaction date"
        value={date}
        onChangeText={setDate}
      />

      <Pressable
        style={styles.button}
        onPress={handleSubmit}
        disabled={isSubmitting}
      >
        <Text style={styles.buttonText}>Save Expense</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
  },
  button: {
    backgroundColor: '#161519',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});

export default ExpenseForm;
