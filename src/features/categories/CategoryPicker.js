import { View, FlatList, Text, Pressable, StyleSheet, Modal } from 'react-native';
import { CATEGORIES } from './categories';

function CategoryPicker({
  visible,
  onClose,
  selectedCategoryId,
  onSelectCategory,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Select Category</Text>
          <FlatList
            data={CATEGORIES}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <Pressable
                style={
                  selectedCategoryId === item.id
                    ? styles.selectedCategoryItem
                    : styles.categoryItem
                }
                onPress={() => {
                    onSelectCategory(item.id);
                  onClose();
                }}
              >
                <Text>{item.label}</Text>
              </Pressable>
            )}
          />
          <Pressable onPress={onClose}>
            <Text>Cancel</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    maxHeight: '70%',
  },

  categoryItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  selectedCategoryItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    backgroundColor: '#19ca4b',
  },
});

export { CategoryPicker };
