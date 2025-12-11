export interface Template {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  downloadUrl: string;
}

export interface Tutorial {
  id: string;
  title: string;
  category: 'Frontend' | 'Backend' | 'Mobile' | 'AI';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  steps: { title: string; content: string }[];
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
}
