import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Button } from 'react-native';
import { useTodo } from '../context/TodoContext';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

const HomeScreen = () => {
  const { tasks, deleteTask, toggleTaskCompletion } = useTodo();
  const { logout } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  const renderItem = ({ item }: { item: any }) => (
    <View style={[styles.card, item.isCompleted && styles.completedCard]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.taskTitle, item.isCompleted && styles.completedText]}>{item.title}</Text>
        <Text>Due: {item.deadline.toDateString()} | Priority: {item.priority}</Text>
      </View>
      <View style={styles.actions}>
        <Button title={item.isCompleted ? "Undo" : "Done"} onPress={() => toggleTaskCompletion(item.id)} />
        <Button title="Del" color="red" onPress={() => deleteTask(item.id)} />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No tasks yet. Add one!</Text>}
      />
      
      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => navigation.navigate('AddTask')}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Button title="Log Out" color="red" onPress={logout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  card: { 
    flexDirection: 'row', 
    padding: 15, 
    backgroundColor: 'white', 
    marginBottom: 10, 
    borderRadius: 8, 
    elevation: 2 
  },
  completedCard: { backgroundColor: '#e0e0e0' },
  taskTitle: { fontSize: 18, fontWeight: 'bold' },
  completedText: { textDecorationLine: 'line-through', color: 'gray' },
  actions: { justifyContent: 'space-between' },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 16, color: 'gray' },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    backgroundColor: 'blue',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  fabText: { color: 'white', fontSize: 30 },
});

export default HomeScreen;