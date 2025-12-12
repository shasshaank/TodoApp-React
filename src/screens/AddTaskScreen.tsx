import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Switch, TouchableOpacity } from 'react-native';
import DatePicker  from 'react-native-date-picker';
import { useTodo } from '../context/TodoContext';
import { useNavigation } from '@react-navigation/native';

const AddTaskScreen = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [deadline, setDeadline] = useState(new Date());
  const [openDate, setOpenDate] = useState(false);
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  
  const { addTask } = useTodo();
  const navigation = useNavigation();

  const handleAdd = async () => {
    if (!title) return;
    await addTask(title, desc, deadline, priority);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
        <Text style={styles.label}>Title</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Do laundry" />

        <Text style={styles.label}>Description</Text>
        <TextInput style={styles.input} value={desc} onChangeText={setDesc} placeholder="Details..." />

        <Text style={styles.label}>Deadline</Text>
        <Button title={deadline.toDateString()} onPress={() => setOpenDate(true)} />
        {/* @ts-ignore */}
        <DatePicker
        modal
        open={openDate}
        date={deadline}
        onConfirm={(date: React.SetStateAction<Date>) => {
        setOpenDate(false);
        setDeadline(date);
        }}
        onCancel={() => setOpenDate(false)}
        />

        <Text style={styles.label}>Priority: {priority}</Text>
        <View style={styles.priorityContainer}>
        {['Low', 'Medium', 'High'].map((p) => (
        <Button 
            key={p} 
            title={p} 
            color={priority === p ? 'blue' : 'gray'} 
            onPress={() => setPriority(p as any)} 
        />
        ))}
      </View>

      <View style={{ marginTop: 20 }}>
        <Button title="Save Task" onPress={handleAdd} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, fontWeight: 'bold', marginTop: 15 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginTop: 5 },
  priorityContainer: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
});

export default AddTaskScreen;