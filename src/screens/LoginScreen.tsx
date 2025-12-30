import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAuth } from '../context/AuthContext';
import StandardInput from '../components/StandardInput';
import GradientButton from '../components/GradientButton';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';

interface LoginScreenProps {
  navigation: any;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const { login, loading } = useAuth();

  const handleLogin = async () => {
    setEmailError('');
    setPasswordError('');
    
    if (!email.trim()) {
      setEmailError('Email is required');
      return;
    }
    if (!password.trim()) {
      setPasswordError('Password is required');
      return;
    }

    const result = await login(email, password);
    if (!result.success) {
      const errorMsg = result.error || 'Login failed. Please try again.';
      // Check if it's an account not found error
      if (errorMsg.toLowerCase().includes('account not created') || 
          errorMsg.toLowerCase().includes('sign up first')) {
        setEmailError(errorMsg);
      } else if (errorMsg.toLowerCase().includes('email') || 
                 errorMsg.toLowerCase().includes('invalid')) {
        setEmailError(errorMsg);
      } else {
        setPasswordError(errorMsg);
      }
    }
  };


  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        style={styles.keyboardView}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
          style={styles.scrollView}>
          <View style={styles.headerSection}>
            <LinearGradient
              colors={[colors.primary.dark, colors.primary.main]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.headerGradient}>
              <View style={styles.headerContent}>
                <View style={styles.headerTop}>
                  <View style={styles.signupContainer}>
                    <Text style={styles.signupText}>Don't have an account?</Text>
                    <TouchableOpacity
                      style={styles.getStartedButton}
                      onPress={() => navigation.navigate('Signup')}
                      activeOpacity={0.7}>
                      <Text style={styles.getStartedText}>Get Started</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.appNameContainer}>
                  <Text style={styles.appName}>Kloudius</Text>
                  <Text style={styles.appSubtitle}>Delivering Exceptional technology & Services</Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.formWrapper}>
            {Platform.OS === 'ios' && <View style={styles.iosMaskTop} />}
            <View style={styles.formContainer}>
              <View style={styles.welcomeSection}>
                <Text style={styles.welcomeTitle}>Welcome Back</Text>
                <Text style={styles.welcomeSubtitle}>Enter your details below</Text>
              </View>

              <View style={styles.form}>
                <StandardInput
                  label="Email Address"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setEmailError('');
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  error={emailError}
                />

                <StandardInput
                  label="Password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setPasswordError('');
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType={Platform.OS === 'ios' ? undefined : undefined}
                  autoComplete={Platform.OS === 'android' ? 'password' : 'off'}
                  keyboardType="default"
                  error={passwordError}
                  rightIcon={
                    <Text style={styles.eyeIcon}>
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </Text>
                  }
                  onRightIconPress={() => setShowPassword(!showPassword)}
                />

                <GradientButton
                  title="Sign in"
                  onPress={handleLogin}
                  loading={loading}
                  variant="primary"
                  style={styles.signInButton}
                />
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.white,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerSection: {
    minHeight: 300,
    marginBottom: -spacing['2xl'],
  },
  headerGradient: {
    minHeight: 300,
    paddingBottom: spacing['2xl'],
  },
  headerContent: {
    flex: 1,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'ios' ? spacing['3xl'] : spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 32,
    color: colors.neutral.white,
    fontWeight: typography.fontWeight.bold,
  },
  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    maxWidth: '100%',
    justifyContent: 'flex-end',
  },
  signupText: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.white,
    opacity: 0.9,
    marginRight: spacing.xs,
  },
  getStartedButton: {
    backgroundColor: colors.primary.light,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginLeft: spacing.xs,
  },
  getStartedText: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.white,
    fontWeight: typography.fontWeight.semibold,
  },
  appNameContainer: {
    // flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
  },
  appName: {
    fontSize: typography.fontSize['5xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.white,
    letterSpacing: typography.letterSpacing.tight,
    marginBottom: spacing.xs,
  },
  appSubtitle: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.regular,
    color: colors.neutral.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  formWrapper: {
    backgroundColor: colors.neutral.white,
    ...(Platform.OS === 'ios' ? {} : {
      borderTopLeftRadius: borderRadius['2xl'],
      borderTopRightRadius: borderRadius['2xl'],
    }),
  },
  iosMaskTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: borderRadius['2xl'] + 1,
    backgroundColor: colors.neutral.white,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    zIndex: 1,
  },
  formContainer: {
    backgroundColor: colors.neutral.white,
    borderTopLeftRadius: borderRadius['2xl'],
    borderTopRightRadius: borderRadius['2xl'],
    padding: spacing.xl,
    paddingTop: spacing['2xl'],
    paddingBottom: spacing['3xl'],
    ...(Platform.OS === 'ios' ? { marginTop: -borderRadius['2xl'] } : {}),
  },
  welcomeSection: {
    marginVertical: spacing.xl,
    textAlign: 'center',
  },
  welcomeTitle: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.gray900,
    marginBottom: spacing.xs,
  },
  welcomeSubtitle: {
    fontSize: typography.fontSize.base,
    color: colors.neutral.gray900,
    fontWeight: typography.fontWeight.regular,
  },
  form: {
    width: '100%',
  },
  signInButton: {
    marginTop: spacing.lg,
  },
  eyeIcon: {
    fontSize: 20,
    color: colors.neutral.gray500,
  },
});

export default LoginScreen;
