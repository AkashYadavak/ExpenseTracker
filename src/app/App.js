import { Text, StyleSheet, StatusBar, ScrollView } from 'react-native';
import ExpenseCard from '../components/ExpenseCard';

const transactions = [
  {
    id: '1',
    merchant: 'Grocery Store',
    category: 'Shopping',
    amount: 450,
  },
  {
    id: '2',
    merchant: 'Metro',
    category: 'Travel',
    amount: 60,
  },
  {
    id: '3',
    merchant: 'Electricity Bill',
    category: 'Utilities',
    amount: 1200,
  },
];

export default function App() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Recent Transactions</Text>

      <Text style={styles.subtitle}>Your latest activity</Text>

      {transactions.map(transaction => (
        <ExpenseCard
          key={transaction.id}
          merchant={transaction.merchant}
          category={transaction.category}
          amount={transaction.amount}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#161519',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
    marginBottom: 24,
  },
});
