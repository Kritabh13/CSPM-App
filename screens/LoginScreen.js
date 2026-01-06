import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, Card, Surface, IconButton } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    // Check if fields are empty
    if (!username || !password) {
      Alert.alert("Error", "Please enter username and password");
      return;
    }

    setIsLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      setIsLoading(false);
      
      // Dummy check for now
      if (username === 'admin' && password === 'admin123') {
        navigation.replace('Home'); // go to Home screen
      } else {
        Alert.alert("Error", "Invalid username or password");
      }
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Surface style={styles.logoSurface}>
              <IconButton 
                icon="shield-check" 
                size={48} 
                iconColor="#2196F3" 
              />
            </Surface>
          </View>
          <Text style={styles.title}>CSPM Tool</Text>
          <Text style={styles.subtitle}>Cloud Security Posture Management</Text>
        </View>

        {/* Login Form Card */}
        <Card style={styles.loginCard}>
          <Card.Content style={styles.cardContent}>
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.loginSubtext}>Sign in to continue to your security dashboard</Text>
            
            <View style={styles.formContainer}>
              <TextInput
                label="Username"
                value={username}
                onChangeText={setUsername}
                style={styles.input}
                mode="outlined"
                left={<TextInput.Icon icon="account" />}
                autoCapitalize="none"
                autoCorrect={false}
              />
              
              <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
                mode="outlined"
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon 
                    icon={showPassword ? "eye-off" : "eye"} 
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
              />
              
              <Button 
                mode="contained" 
                onPress={handleLogin}
                loading={isLoading}
                disabled={isLoading}
                style={styles.loginButton}
                contentStyle={styles.loginButtonContent}
                icon="login"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Demo Credentials Card */}
        <Card style={styles.demoCard}>
          <Card.Content>
            <View style={styles.demoHeader}>
              <IconButton icon="information" size={20} iconColor="#FF9800" />
              <Text style={styles.demoTitle}>Demo Credentials</Text>
            </View>
            <Text style={styles.demoText}>Username: admin</Text>
            <Text style={styles.demoText}>Password: admin123</Text>
          </Card.Content>
        </Card>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Secure • Reliable • Professional</Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoSurface: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  loginCard: {
    borderRadius: 16,
    elevation: 8,
    marginBottom: 20,
    backgroundColor: 'white',
  },
  cardContent: {
    padding: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
    marginBottom: 8,
  },
  loginSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  formContainer: {
    gap: 16,
  },
  input: {
    backgroundColor: 'white',
  },
  loginButton: {
    marginTop: 16,
    borderRadius: 8,
    elevation: 2,
  },
  loginButtonContent: {
    paddingVertical: 8,
  },
  demoCard: {
    borderRadius: 12,
    elevation: 2,
    marginBottom: 20,
    backgroundColor: '#FFF3E0',
  },
  demoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  demoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E65100',
  },
  demoText: {
    fontSize: 14,
    color: '#BF360C',
    fontFamily: 'monospace',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  versionText: {
    fontSize: 12,
    color: '#999',
  },
});
