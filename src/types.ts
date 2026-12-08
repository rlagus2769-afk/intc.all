export type CategoryValue = '러닝·운동' | '홀덤·보드게임' | '카페·전시';
export type CategoryFilter = '전체' | CategoryValue;
export type TabKey = 'home' | 'lightning' | 'chat' | 'profile';

export interface Listing {
  id: string;
  title: string;
  price_krw: number;
  category: string;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string;
  image_url: string;
  created_at: string;
}

export interface FriendWidgetStatus {
  id: string;
  name: string;
  timeAgo: string;
  statusText: string;
  avatarUrl: string;
  cardImageUrl?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  isMe?: boolean;
  text: string;
  time: string;
}

export interface ArchiveEntry {
  id: string;
  dateLabel: string;
  title: string;
  location: string;
  note: string;
}

export const ASSETS = {
  yujin: '/src/assets/images/avatar_yujin_1796714872074.jpg',
  seoyeon: '/src/assets/images/avatar_seoyeon_1796714871485.jpg',
  minjun: '/src/assets/images/avatar_minjun_1796714873187.jpg',
  jiwoo: '/src/assets/images/avatar_jiwoo_1796714872667.jpg',
  hanriverRun: '/src/assets/images/thumb_hanriver_run_1796714873286.jpg',
  seongsuCafe: '/src/assets/images/thumb_seongsu_cafe_1796714872819.jpg',
} as const;

export const NEIGHBORHOOD_ZONES = [
  {
    short: '합정·여의도 반경 3km',
    full: '서울 마포구 합정·홍대 반경 2km 인증 완료',
    badge: '마포구 합정동 동네 인증',
  },
  {
    short: '여의도·당산 반경 3km',
    full: '서울 영등포구 여의도 반경 3km 인증 완료',
    badge: '영등포구 여의도동 동네 인증',
  },
  {
    short: '성수·건대 반경 2km',
    full: '서울 성동구 성수동 반경 2km 인증 완료',
    badge: '성동구 성수동 동네 인증',
  },
] as const;

export const CATEGORIES: { label: CategoryFilter; value: CategoryFilter }[] = [
  { label: '전체', value: '전체' },
  { label: '러닝·운동', value: '러닝·운동' },
  { label: '홀덤·보드게임', value: '홀덤·보드게임' },
  { label: '카페·전시', value: '카페·전시' },
];
