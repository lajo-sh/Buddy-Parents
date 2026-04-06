export type OverallStatus = "all_clear" | "attention";

export type AlertSeverity = "gentle" | "needs_attention";

export type Alert = {
  id: string;
  title: string;
  timeLabel: string;
  whatHappened: string;
  whyItMatters: string;
  suggestedAction: string;
  severity: AlertSeverity;
};

export type HomeData = {
  overallStatus: OverallStatus;
  deviceOnline: boolean;
  alertStats: {
    last24Hours: number;
    thisWeekReviewed: number;
  };
};

export type ActivityMetric = {
  id: string;
  icon: "chatbubbles" | "people" | "time";
  title: string;
  description: string;
  level: "Normal" | "Low" | "High" | "Better" | "Worse";
};

export type ActivityData = {
  period: string;
  metrics: ActivityMetric[];
};

export type Device = {
  id: string;
  name: string;
  status: "online" | "offline";
  lastCheck: string;
};

export type SafetyControlValue = boolean | string;

export type SafetyControl = {
  key: string;
  title: string;
  description: string;
  defaultValue: SafetyControlValue;
};

export type ControlsData = {
  safetyControls: SafetyControl[];
};
