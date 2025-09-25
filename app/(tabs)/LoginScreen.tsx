import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Animated,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { TextInput, Button, Card, Text, HelperText, ActivityIndicator } from 'react-native-paper';
import { Role, useAuth } from '@/context/AuthContext';
import axios from 'axios';

const { width, height } = Dimensions.get('window');

const demoUsers = [
  { username: 'admin', password: 'password', role: 'Admin' },
  { username: 'abhay', password: 'password', role: 'User' },
  { username: 'karan', password: 'password', role: 'Quality/Technical' },
  { username: 'priya', password: 'password', role: 'Finance' },
  { username: 'aman', password: 'password', role: 'Reviewer' },
  { username: 'anurag', password: 'password', role: 'HOD' },
  { username: 'ramaraju', password: 'password', role: 'OM Head' },
  { username: 'bani', password: 'password', role: 'Approver' },
];

const LoginScreen: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // Use environment variable for API base URL
    const Api_base = process.env.EXPO_PUBLIC_API_URL || '';

  const { login } = useAuth();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 100, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
        Alert.alert('Error', 'Please enter both username and password');
        return;
    }

    setIsLoading(true);

    try {
        // Send GET request with query params
        const response = await axios.get(`${Api_base}/Users/Login`, {
        params: {
            Username: username.toLowerCase().trim(),
            Password: password.toLowerCase().trim(),
        },
        });

        const result = response.data;

        if (!result.success) {
        throw new Error(result.message || 'Login failed');
        }

        // Extract API user object
        const apiUser = result.data;
        const userData = {
        id: apiUser.id,
        name: apiUser.name,
        email: apiUser.email,
        roleId: apiUser.roleId,
        approvalLevel: apiUser.approvalLevel,
        isActive: apiUser.isActive,
        userApprovers: apiUser.userApprovers ?? [],
        refreshToken: apiUser.refreshToken,
        tokenExpireTimes: apiUser.tokenExpireTimes,
        token: apiUser.token,
        };

        // After getting apiUser
        const rolesResponse = await axios.get(`${Api_base}/RoleMasters`, {
        headers: { Authorization: `Bearer ${apiUser.token}` },
        });

        const roles: Role[] = rolesResponse.data.data.map((r: any) => ({
            id: r.id,
            role: r.role,
            description: r.description,
        }));

        // Save user + token to context
        await login(userData, apiUser.token, roles);

        Alert.alert('Success', `Welcome ${apiUser.name}!`);
    } catch (error: any) {
        console.error('Login error:', error);
        Alert.alert(
        'Error',
        error.response?.data?.message || error.message || 'Something went wrong'
        );
    } finally {
        setIsLoading(false);
    }
};

  return (
    <>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#667eea', '#764ba2', '#f093fb']} style={styles.container}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
          <Animated.View
            style={[
              styles.loginContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
              },
            ]}
          >
            <BlurView intensity={80} style={styles.blurContainer}>
              <Card style={styles.card}>
                <Card.Title
                  title="Master Data Management"
                  subtitle="Login Portal"
                  left={props => <Ionicons name="server" size={32} color="#4facfe" />}
                />
                <Card.Content>
                  <TextInput
                    label="Username"
                    value={username}
                    onChangeText={setUsername}
                    left={<TextInput.Icon icon="account" />}
                    mode="outlined"
                    style={styles.input}
                  />
                  <TextInput
                    label="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    left={<TextInput.Icon icon="lock" />}
                    right={
                      <TextInput.Icon
                        icon={showPassword ? 'eye-off' : 'eye'}
                        onPress={() => setShowPassword(!showPassword)}
                      />
                    }
                    mode="outlined"
                    style={styles.input}
                  />

                  <Button
                    mode="contained"
                    onPress={handleLogin}
                    style={styles.loginButton}
                    disabled={isLoading}
                  >
                    {isLoading ? <ActivityIndicator animating={true} color="white" /> : 'Sign In'}
                  </Button>
                </Card.Content>
              </Card>
            </BlurView>
          </Animated.View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  keyboardView: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  loginContainer: { width: '100%', maxWidth: 420, alignSelf: 'center' },
  blurContainer: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    elevation: 4,
  },
  input: {
    marginBottom: 16,
  },
  loginButton: {
    marginTop: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
});

export default LoginScreen;