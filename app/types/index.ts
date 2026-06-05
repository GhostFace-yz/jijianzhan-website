export interface Case {
  id: string;
  title: string;
  type: string;
  year: string;
  description: string;
  image: string;
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
}

export interface SiteInfo {
  name: string;
  tagline: string;
  subtagline: string;
  email: string;
  phone: string;
  wechat: string;
  year: number;
  stats: {
    projects: string;
    satisfaction: string;
    delivery: string;
  };
}
