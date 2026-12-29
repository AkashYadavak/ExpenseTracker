import { Text, StyleSheet, StatusBar, ScrollView } from 'react-native';
import { useState } from 'react';
import ExpenseCard from '../components/ExpenseCard';
import ExpenseForm from '../features/transactions/ExpenseForm'




export default function App() {

  const [transactions, setTransactions] = useState([
    {
      id: '1',
      merchant: 'Grocery Store',
      categoryId: 'shopping',
      amount: 45000,
    },
    {
      id: '2',
      merchant: 'Metro',
      categoryId: 'transport',
      amount: 6000,
    },
    {
      id: '3',
      merchant: 'Electricity Bill',
      categoryId: 'utilities',
      amount: 120000,
    },
  ]);

  const handleAddExpense = (transaction) => {
   
    setTransactions((prevTrans)=>([...prevTrans, transaction]));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      <Text>Expense Tracker</Text>
      <Text>Your finances, your control</Text>
      <Text style={styles.title}>Recent Transactions</Text>
      <Text style={styles.subtitle}>Your latest activity</Text>

      {transactions.map(transaction => (
        <ExpenseCard
          key={transaction.id}
          merchant={transaction.merchant}
          categoryId={transaction.categoryId}
          amount={transaction.amount}
        />
      ))}

      <ExpenseForm onAddExpense={handleAddExpense}/>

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
