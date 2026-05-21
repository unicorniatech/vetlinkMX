import { StyleSheet } from "react-native";

export const colors = {
  green: "#35A978",
  greenDark: "#13795B",
  greenSoft: "#EAF7F1",
  slate: "#1E293B",
  slateMuted: "#64748B",
  gray: "#F3F6F8",
  line: "#DDE7E2",
  white: "#FFFFFF",
  orange: "#F97316",
  red: "#DC2626",
  yellowSoft: "#FEF7CD",
  blueSoft: "#E8F1FF"
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28
};

export const typography = {
  title: 28,
  h1: 24,
  h2: 18,
  body: 15,
  small: 12
};

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.gray
  },
  content: {
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    padding: spacing.lg,
    gap: spacing.md
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm
  },
  between: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.md
  },
  label: {
    fontSize: typography.small,
    color: colors.slateMuted,
    fontWeight: "700",
    textTransform: "uppercase"
  },
  input: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: 11,
    color: colors.slate,
    fontSize: typography.body
  }
});
