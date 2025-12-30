import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Animated,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useAuth } from '../context/AuthContext';
import GradientButton from '../components/GradientButton';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';

const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}>
          {/* Header Section with Gradient */}
          <LinearGradient
            colors={[colors.primary.dark, colors.primary.main]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.headerGradient}>
            <SafeAreaView>
              <View style={styles.headerContent}>
                <View style={styles.avatarContainer}>
                  <View style={styles.avatar}>
                    <Text style={styles.avatarText}>
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </Text>
                  </View>
                </View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.name}>
                  {user?.name || 'User'}
                </Text>
                <Text style={styles.subtitle}>
                  {user?.email || 'N/A'}
                </Text>
              </View>
            </SafeAreaView>
          </LinearGradient>

          {/* Profile Information Card */}
          <View style={styles.profileCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Profile Information</Text>
            </View>
            
            <View style={styles.infoSection}>
              <View style={styles.infoItem}>
                <View style={[styles.infoIconContainer, styles.infoIconContainerBlue]}>
                  <Text style={styles.infoIcon}>👤</Text>
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>FULL NAME</Text>
                  <Text style={styles.infoValue}>{user?.name || 'N/A'}</Text>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.infoItem}>
                <View style={styles.infoIconContainer}>
                  <Text style={styles.infoIcon}>✉️</Text>
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>EMAIL ADDRESS</Text>
                  <Text style={styles.infoValue} numberOfLines={1}>
                    {user?.email || 'N/A'}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* Sign Out Button */}
          <GradientButton
            title="Sign Out"
            onPress={logout}
            variant="primary"
            style={styles.logoutButton}
          />
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.gray50,
    paddingTop: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing['3xl'],
  },
  content: {
    width: '100%',
  },
  headerGradient: {
    paddingTop: Platform.OS === 'ios' ? 0 : spacing['2xl'],
    paddingBottom: spacing['2xl'],
    paddingHorizontal: Platform.OS === 'ios' ? 0 : spacing['2xl'],
    borderBottomLeftRadius: borderRadius['2xl'],
    borderBottomRightRadius: borderRadius['2xl'],
    marginBottom: spacing.lg,
  },
  headerContent: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? spacing.xl : 0,
  },
  avatarContainer: {
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: borderRadius.full,
    backgroundColor: colors.neutral.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.primary.main,
  },
  greeting: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.regular,
    color: colors.neutral.white,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  name: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.white,
    letterSpacing: typography.letterSpacing.tight,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.fontSize.sm,
    color: colors.neutral.white,
    opacity: 0.8,
    fontWeight: typography.fontWeight.regular,
    marginBottom: Platform.OS === 'ios' ? spacing['2xl'] : 0,
  },
  profileCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.xl,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: spacing.xl,
  },
  cardHeader: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.gray900,
  },
  infoSection: {
    width: '100%',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.md,
  },
  infoIconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.neutral.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  infoIconContainerBlue: {
    backgroundColor: colors.info.light,
  },
  infoIcon: {
    fontSize: 20,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: typography.fontSize.xs,
    color: colors.neutral.gray500,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: typography.letterSpacing.wide,
  },
  infoValue: {
    fontSize: typography.fontSize.base,
    color: colors.neutral.gray900,
    fontWeight: typography.fontWeight.semibold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.neutral.gray200,
    marginVertical: spacing.md,
    marginLeft: 56,
  },
  logoutButton: {
    marginHorizontal: spacing.lg,
    width: '90%',
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
});

export default HomeScreen;

