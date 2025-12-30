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

interface SignupScreenProps {
  navigation: any;
}

const SignupScreen: React.FC<SignupScreenProps> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const { signup, loading } = useAuth();

  const handleSignup = async () => {
    setNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');

    // Client-side validation
    if (!name.trim()) {
      setNameError('Name is required');
      return;
    }
    if (!email.trim()) {
      setEmailError('Email is required');
      return;
    }
    if (!password.trim()) {
      setPasswordError('Password is required');
      return;
    }
    if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match');
      return;
    }

    const result = await signup(email, password, name);
    if (!result.success) {
      const errorMsg = result.error || 'Signup failed. Please try again.';
      if (errorMsg.toLowerCase().includes('email')) {
        setEmailError(errorMsg);
      } else if (errorMsg.toLowerCase().includes('password')) {
        setPasswordError(errorMsg);
      } else {
        setEmailError(errorMsg);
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
                    <Text style={styles.signupText}>Already have an account?</Text>
                    <TouchableOpacity
                      style={styles.getStartedButton}
                      onPress={() => navigation.navigate('Login')}
                      activeOpacity={0.7}>
                      <Text style={styles.getStartedText}>Sign In</Text>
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
                <Text style={styles.welcomeTitle}>Create Account</Text>
                <Text style={styles.welcomeSubtitle}>Enter your details below</Text>
              </View>

              <View style={styles.form}>
                <StandardInput
                  label="Full Name"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    setNameError('');
                  }}
                  autoCapitalize="words"
                  error={nameError}
                />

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
                  autoComplete={Platform.OS === 'android' ? 'password-new' : 'off'}
                  keyboardType="default"
                  error={passwordError}
                  rightIcon={
                    <Text style={styles.eyeIcon}>
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </Text>
                  }
                  onRightIconPress={() => setShowPassword(!showPassword)}
                />

                <StandardInput
                  label="Confirm Password"
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    setConfirmPasswordError('');
                  }}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  textContentType={Platform.OS === 'ios' ? undefined : undefined}
                  autoComplete={Platform.OS === 'android' ? 'password-new' : 'off'}
                  keyboardType="default"
                  error={confirmPasswordError}
                  rightIcon={
                    <Text style={styles.eyeIcon}>
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </Text>
                  }
                  onRightIconPress={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                />

                <GradientButton
                  title="Create Account"
                  onPress={handleSignup}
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
    backgroundColor: 'transparent',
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

export default SignupScreen;

