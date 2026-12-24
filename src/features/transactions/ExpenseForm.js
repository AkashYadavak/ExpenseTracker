import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native'


function ExpenseForm() {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.title}>Add Transaction</Text>
          <Text style={styles.subtitle}>Record a new expense</Text>
        </View>

        <Text>Merchant name</Text>
        <TextInput style={styles.input} placeholder="e.g. Amazon, Grocery Store"/>

        <Text>Amount(₹)</Text>
        <TextInput style={styles.input} keyboardType="numeric" placeholder="e.g.450"/>
        
            
        <Text>Category</Text>
        <TextInput style={styles.input} placeholder="Select Category"/>

        <Text>Date</Text>
        <TextInput style={styles.input} placeholder="Select transaction date"/>
        
            <Pressable style={styles.button} onPress={()=>{}}>
                <Text>Save Expense</Text>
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
        borderRadius: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fffff',
        fontWeight: '700',
    },
});

export default ExpenseForm;