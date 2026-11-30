export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'palette' | 'database' | 'smartphone';
  spanClass?: string; // For Bento Grid layout
}

export interface ProjectStats {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  category: string; // e.g. "Mobile & Logic"
  image: string; // Main thumbnail
  year: string;
  description: string;
  
  // Tech Stack Tags
  tags: string[]; 
  
  // Modal Content: The Logic (Backend/Data)
  logicTitle: string;
  logicSnippet: string; // Code block or query
  logicDescription: string;

  // Modal Content: The Visual (Frontend/Design)
  visualImage: string; // Specific UI detail image
  visualDescription: string;

  // Key Results
  stats: ProjectStats[];
  link?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}