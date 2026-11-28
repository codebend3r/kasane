import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import iconLayered from "@assets/icon.png";
import iconLight from "@assets/icons/icon-light.png";
import iconSplit from "@assets/icons/icon-split.png";
import { APP_ICONS, type AppIcon, type AppIconId } from "@/data/appIcons";
import { useAppIcon } from "@/state/appIcon";
import { COLOR, FONT, pressFeedback, SPACE, TEXT } from "@/theme";

const ICON_SOURCE: Record<AppIconId, ImageSourcePropType> = {
  layered: iconLayered,
  split: iconSplit,
  light: iconLight,
};

const ICON_SIZE = 72;

/**
 * Lets the user choose which of the Kasane icons sits on their home screen.
 * Only meaningful where `canChangeAppIcon` is true; the screen decides
 * whether to mount it.
 */
export function AppIconPicker() {
  const iconId = useAppIcon((s) => s.iconId);
  const setIcon = useAppIcon((s) => s.setIcon);
  const [hasFailed, setHasFailed] = useState(false);

  const choose = (icon: AppIcon) => {
    setHasFailed(false);
    setIcon(icon).catch(() => setHasFailed(true));
  };

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>App icon</Text>
      <View style={styles.options} accessibilityRole="radiogroup">
        {APP_ICONS.map((icon) => (
          <Pressable
            key={icon.id}
            onPress={() => choose(icon)}
            accessibilityRole="radio"
            accessibilityLabel={`${icon.label} app icon`}
            accessibilityState={{ checked: icon.id === iconId }}
            style={(state) => [styles.option, pressFeedback(state)]}
          >
            <View
              style={[styles.frame, icon.id === iconId && styles.frameActive]}
            >
              <Image source={ICON_SOURCE[icon.id]} style={styles.icon} />
            </View>
            <Text
              style={[styles.label, icon.id === iconId && styles.labelActive]}
            >
              {icon.label}
            </Text>
          </Pressable>
        ))}
      </View>
      {hasFailed && (
        <Text style={styles.error}>
          The icon could not be changed. Try again.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: SPACE.lg },
  heading: { ...TEXT.eyebrow, color: COLOR.textMuted },
  options: { flexDirection: "row", flexWrap: "wrap", gap: SPACE.xl },
  option: { alignItems: "center", gap: SPACE.md },
  // The frame keeps its width whether or not it is selected, so choosing an
  // icon never shifts its neighbours.
  frame: {
    padding: SPACE.xs,
    borderWidth: 2,
    borderRadius: 22,
    borderColor: COLOR.borderInactive,
  },
  frameActive: { borderColor: COLOR.accent },
  icon: { width: ICON_SIZE, height: ICON_SIZE, borderRadius: 16 },
  label: { ...TEXT.chipLabel, color: COLOR.textMuted },
  labelActive: { color: COLOR.accent },
  error: { color: COLOR.danger, fontSize: 14, fontFamily: FONT.medium },
});
