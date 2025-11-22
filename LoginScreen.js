import React, { useState, useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ActivityIndicator,
  Animated,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { initDatabase, loginUser } from './db';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dbReady, setDbReady] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    initializeDatabase();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);

  const initializeDatabase = async () => {
    try {
      await initDatabase();
      setDbReady(true);
    } catch (error) {
      Alert.alert('Database Error', 'Failed to initialize database.');
    }
  };

  const handleLogin = async () => {
    if (!dbReady) {
      Alert.alert('Please wait', 'Database is still initializing...');
      return;
    }

    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    try {
      const user = await loginUser(email, password);
      navigation.navigate('Profile', { user });
      setEmail('');
      setPassword('');
    } catch (error) {
      Alert.alert('Login Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Upper Right Info Icon */}
      <TouchableOpacity
        style={styles.topRightIcon}
        onPress={() => navigation.navigate('UserInfo')} // Link to UserInfoScreen
      >
        <Ionicons name="information-circle-outline" size={28} color="#4DA3FF" />
      </TouchableOpacity>

      {/* Header */}
      <Animated.View style={[styles.headerContainer, { opacity: fadeAnim }]}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue</Text>
      </Animated.View>

      {/* Form */}
      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={dbReady && !loading}
          placeholderTextColor="#999"
        />

        {/* Password */}
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            editable={dbReady && !loading}
            placeholderTextColor="#999"
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? "eye-off" : "eye"}
              size={22}
              color="#666"
            />
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.button, (!dbReady || loading) && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={!dbReady || loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        {/* Register Link */}
        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
          disabled={!dbReady}
        >
          <Text style={[styles.link, !dbReady && styles.linkDisabled]}>
            Don't have an account? Register
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'floralwhite',
    justifyContent: 'center',
    padding: 20,
  },

  topRightIcon: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 60 : 30,
    right: 20,
    zIndex: 10,
  },

  headerContainer: {
    marginBottom: 40,
    alignItems: 'center',
  },

  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },

  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },

  formContainer: {
    backgroundColor: 'mistyrose',
    padding: 25,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  input: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    color: '#1E1E1E',
    paddingRight: 45,
    marginBottom: 15,
  },

  passwordContainer: {
    position: 'relative',
    marginBottom: 15,
  },

  eyeIcon: {
    position: 'absolute',
    right: 15,
    top: '50%',
    transform: [{ translateY: -11 }],
    zIndex: 1,
  },

  button: {
    backgroundColor: '#4DA3FF',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 15,
  },

  buttonDisabled: {
    backgroundColor: '#a0c4ff',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  link: {
    color: '#4DA3FF',
    textAlign: 'center',
    fontSize: 15,
  },

  linkDisabled: {
    color: '#aaa',
  },
});

export default LoginScreen;