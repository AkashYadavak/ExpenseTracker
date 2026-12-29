import { View, Text, StyleSheet } from 'react-native';
import { CATEGORIES } from '../features/categories/categories';

function ExpenseCard({ merchant, categoryId, amount }) {
  const formattedAmount = (amount / 100).toFixed(2);
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.merchant}>{merchant}</Text>
        <Text style={styles.category}>{CATEGORIES.find((item)=>(item.id === categoryId)?.label)}</Text>
      </View>

      <Text style={styles.amount}>− ₹{formattedAmount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  merchant: {
    fontSize: 16,
    fontWeight: '700',
  },

  category: {
    fontSize: 12,
    fontWeight: '500',
    color: '#888888',
  },

  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222222',
  },
});

export default ExpenseCard;
