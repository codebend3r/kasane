import { AppIconPicker } from "@/components/AppIconPicker";
import { Page } from "@/components/Page";
import { canChangeAppIcon } from "@/state/appIcon";

export default function SettingsScreen() {
  return (
    <Page
      eyebrow="Account"
      title="Settings"
      blurb={canChangeAppIcon ? undefined : "Settings are coming soon."}
    >
      {canChangeAppIcon && <AppIconPicker />}
    </Page>
  );
}
