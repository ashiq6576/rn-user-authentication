import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const GradientButton: React.FC<GradientButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
  style,
  textStyle,
}) => {
  const getGradientColors = () => {
    switch (variant) {
      case 'primary':
        return [colors.primary.main, colors.secondary.main]; // Purple to pink
      case 'secondary':
        return colors.gradients.secondary;
      default:
        return [colors.primary.main, colors.secondary.main];
    }
  };

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        style={[styles.outlineButton, style]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}>
        {loading ? (
          <ActivityIndicator color={colors.primary.main} />
        ) : (
          <Text style={[styles.outlineButtonText, textStyle]}>{title}</Text>
        )}
      </TouchableOpacity>
    );
  }

  const gradientColors = getGradientColors();
  
  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[
        styles.gradient,
        styles.buttonContainer,
        (disabled || loading) && styles.gradientDisabled,
        style,
      ]}>
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={styles.touchable}>
        {loading ? (
          <ActivityIndicator color={colors.neutral.white} />
        ) : (
          <Text style={[styles.buttonText, textStyle]}>{title}</Text>
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    width: '100%',
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  gradient: {
    borderRadius: borderRadius.md,
    minHeight: 56,
    width: '100%',
  },
  touchable: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    width: '100%',
  },
  gradientDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.neutral.white,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: typography.letterSpacing.wide,
  },
  outlineButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary.main,
    backgroundColor: 'transparent',
    minHeight: 56,
  },
  outlineButtonText: {
    color: colors.primary.main,
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: typography.letterSpacing.wide,
  },
});

export default GradientButton;

