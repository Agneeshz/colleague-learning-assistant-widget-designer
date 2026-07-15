export interface LearningResult {
  id: string;
  title: string;
  category: "Course" | "Channel" | "Linked Content" | "Video" | "Article" | string;
  provider: string;
  description: string;
  url: string;
  duration?: string;
  rating?: string;
  difficulty?: "Beginner" | "Intermediate" | "Advanced" | string;
  pathwaySteps?: { title: string; duration: string; description: string }[];
}

export interface WidgetData {
  title: string;
  category: string;
  subtitle: string;
  results: LearningResult[];
}
