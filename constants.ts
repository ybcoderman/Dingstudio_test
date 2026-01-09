import { BlogPost, SiteConfig } from './types';

export const DEFAULT_CONFIG: SiteConfig = {
  heroTitle: "브랜드의 가치를 높이는 디자인",
  heroSubtitle: "딩스튜디오는 예술적인 감각과 기술적 전문성으로 귀하의 비즈니스를 디지털 세상의 중심으로 이끕니다.",
  contactEmail: "contact@dingstudio.kr",
  contactPhone: "02-1234-5678"
};

export const DEFAULT_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '미니멀리즘 디자인의 미래',
    excerpt: '복잡한 세상 속에서 단순함이 가지는 힘에 대하여 이야기합니다.',
    content: '미니멀리즘은 단순한 트렌드가 아닙니다. 그것은 정보를 명확하게 전달하고 사용자 경험을 극대화하는 가장 강력한 도구입니다...',
    date: '2023-10-15',
    imageUrl: 'https://picsum.photos/id/42/800/600'
  },
  {
    id: '2',
    title: '성공적인 브랜드 리뉴얼 사례',
    excerpt: '오래된 브랜드가 현대적인 감각으로 다시 태어나는 과정.',
    content: '브랜드 리뉴얼은 단순한 로고 변경이 아닙니다. 기업의 철학을 재정의하고 시각적 언어로 번역하는 복잡하고 섬세한 작업입니다...',
    date: '2023-11-02',
    imageUrl: 'https://picsum.photos/id/20/800/600'
  },
  {
    id: '3',
    title: '웹 접근성과 UX',
    excerpt: '모두를 위한 웹사이트를 만드는 방법.',
    content: '웹 접근성은 장애 유무와 관계없이 모든 사용자가 웹사이트를 이용할 수 있도록 보장하는 것입니다. 이는 윤리적 책임이자 비즈니스 기회입니다...',
    date: '2023-11-20',
    imageUrl: 'https://picsum.photos/id/60/800/600'
  }
];

export const ADMIN_PASSWORD = "admin"; // Simulated password
export const STORAGE_KEYS = {
  POSTS: 'ding_posts',
  CONFIG: 'ding_config',
  AUTH: 'ding_auth_token'
};