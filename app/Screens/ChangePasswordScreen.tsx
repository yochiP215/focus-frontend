import { View, Text, StyleSheet } from 'react-native';

interface ChangePasswordScreenProps { }

const ChangePasswordScreen: React.FC<ChangePasswordScreenProps> = () => {


  return (
    <View style={styles.container}>
      <Text style={styles.title}>This is ChangePasswordScreen component</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
    textAlign: 'center',
  },
});

export default ChangePasswordScreen;