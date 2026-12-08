import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { BottomNav } from './components/BottomNav';
import { ChatCheckinScreen } from './components/ChatCheckinScreen';
import {
  CreateListingPayload,
  CreateListingScreen,
} from './components/CreateListingScreen';
import { HomeFeedScreen } from './components/HomeFeedScreen';
import { ListingDetailScreen } from './components/ListingDetailScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { ProfileScreen } from './components/ProfileScreen';
import {
  ASSETS,
  ArchiveEntry,
  CategoryFilter,
  ChatMessage,
  FriendWidgetStatus,
  Listing,
  TabKey,
} from './types';

const SUPABASE_URL = 'https://dndjsdhytomnnvssfkqg.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_hVGk8fpcm9-GTK_WOgZuvw_a4Wtm3Cd';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const LISTING_COLUMNS =
  'id, title, price_krw, category, seller_name, campus_zone, urgency_badge, image_url, created_at';

const INITIAL_FRIEND_STATUSES: FriendWidgetStatus[] = [
  {
    id: 'f-seoyeon',
    name: '서연',
    timeAgo: '방금 전',
    statusText: '합정에서 디카페인 수혈 중',
    avatarUrl: ASSETS.seoyeon,
    cardImageUrl: ASSETS.seongsuCafe,
  },
  {
    id: 'f-minjun',
    name: '민준',
    timeAgo: '12분 전',
    statusText: '한강 5km 뛸 사람?',
    avatarUrl: ASSETS.minjun,
    cardImageUrl: ASSETS.hanriverRun,
  },
  {
    id: 'f-jiwoo',
    name: '지우',
    timeAgo: '25분 전',
    statusText: '성수 카페 멍 때리는 중',
    avatarUrl: ASSETS.jiwoo,
    cardImageUrl: ASSETS.seongsuCafe,
  },
  {
    id: 'f-yujin',
    name: '나(유진)',
    timeAgo: '32분 전',
    statusText: '합정 보드게임 1자리 구하는 중',
    avatarUrl: ASSETS.yujin,
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: '민준 (호스트)',
    text: '물빛무대 오른쪽 편의점 앞 벤치에 있어요!',
    time: '19:38',
  },
  {
    id: 'm2',
    sender: '지수',
    text: '저도 방금 도착해서 스트레칭 중이에요',
    time: '19:40',
  },
  {
    id: 'm3',
    sender: '나',
    isMe: true,
    text: '저 여의나루역 2번 출구 에스컬레이터 올라가고 있어요!',
    time: '19:42',
  },
];

const INITIAL_ARCHIVES: ArchiveEntry[] = [
  {
    id: 'a1',
    dateLabel: '12.06',
    title: '한강 5km 러닝 · 4명 완료',
    location: '여의도',
    note: '뒤풀이 없이 깔끔하게 35분 뛰고 해산. 체크인 예치금 5,000원 즉시 환급 완료.',
  },
  {
    id: 'a2',
    dateLabel: '12.02',
    title: '찐친 위젯 모음',
    location: '서연 · 민준',
    note: '성수 카페 멍, 합정 디카페인 수혈 등 찐친 서클과 소소한 순간을 남겼어요.',
  },
];

export default function App() {
  // Navigation & Screen States
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [createModalMode, setCreateModalMode] = useState<
    'widget' | 'listing' | null
  >(null);

  // Supabase Listings State
  const [listings, setListings] = useState<Listing[]>([]);
  const [totalListingsCount, setTotalListingsCount] = useState(0);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('전체');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Neighborhood, Widget, Check-in, Chat & Archive State
  const [selectedZoneIndex, setSelectedZoneIndex] = useState(0);
  const [widgetEnabled, setWidgetEnabled] = useState(true);
  const [invitedExtraFriends, setInvitedExtraFriends] = useState<string[]>([]);
  const [friendStatuses, setFriendStatuses] = useState<FriendWidgetStatus[]>(
    INITIAL_FRIEND_STATUSES
  );
  const [joinedListingIds, setJoinedListingIds] = useState<string[]>([]);
  const [activeChatListing, setActiveChatListing] = useState<Listing | null>(
    null
  );
  const [checkedIn, setCheckedIn] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [archives, setArchives] = useState<ArchiveEntry[]>(INITIAL_ARCHIVES);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const fetchListings = useCallback(async (category: CategoryFilter) => {
    setLoading(true);
    setErrorMessage(null);

    try {
      let query = supabase
        .from('listings')
        .select(LISTING_COLUMNS)
        .order('created_at', { ascending: false });

      if (category !== '전체') {
        query = query.eq('category', category);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      const rows = (data ?? []) as Listing[];
      setListings(rows);
      if (category === '전체') {
        setTotalListingsCount(rows.length);
      }
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Supabase 데이터를 조회하지 못했습니다.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on mount and whenever activeCategory changes
  useEffect(() => {
    fetchListings(activeCategory);
  }, [activeCategory, fetchListings]);

  // Supabase Realtime subscription for instant feed synchronization
  useEffect(() => {
    const channel = supabase
      .channel('listings-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'listings' },
        (payload) => {
          const inserted = payload.new as Listing;
          setTotalListingsCount((count) => count + 1);
          setListings((prev) => {
            if (prev.some((item) => item.id === inserted.id)) {
              return prev;
            }
            if (
              activeCategory !== '전체' &&
              inserted.category !== activeCategory
            ) {
              return prev;
            }
            return [inserted, ...prev];
          });
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'listings' },
        (payload) => {
          const updated = payload.new as Listing;
          setListings((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
          );
          setSelectedListing((prev) =>
            prev && prev.id === updated.id ? updated : prev
          );
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'listings' },
        (payload) => {
          const deletedId = (payload.old as { id?: string })?.id;
          if (!deletedId) return;
          setListings((prev) => prev.filter((item) => item.id !== deletedId));
          setTotalListingsCount((count) => Math.max(0, count - 1));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [activeCategory]);

  const handleCreateListing = async (payload: CreateListingPayload) => {
    const { data, error } = await supabase
      .from('listings')
      .insert([
        {
          title: payload.title,
          price_krw: payload.price_krw,
          category: payload.category,
          seller_name: payload.seller_name,
          campus_zone: payload.campus_zone,
          urgency_badge: payload.urgency_badge,
          image_url: payload.image_url,
        },
      ])
      .select(LISTING_COLUMNS)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    if (data) {
      const inserted = data as Listing;
      setListings((prev) => {
        if (prev.some((item) => item.id === inserted.id)) return prev;
        if (activeCategory !== '전체' && inserted.category !== activeCategory) {
          return prev;
        }
        return [inserted, ...prev];
      });
      setTotalListingsCount((count) => count + 1);
      setArchives((prev) => [
        {
          id: `arch-${inserted.id}`,
          dateLabel: '오늘',
          title: inserted.title,
          location: inserted.campus_zone,
          note: `${inserted.category} 번개를 직접 열었어요 (${inserted.urgency_badge}).`,
        },
        ...prev,
      ]);
    }

    setCreateModalMode(null);
    setSelectedListing(null);
    setActiveTab('home');
    if (activeCategory !== '전체' && activeCategory !== payload.category) {
      setActiveCategory('전체');
    }
    showToast('동네 번개가 실시간 피드에 등록되었어요!');
  };

  const handleCreateWidgetStatus = (
    statusText: string,
    cardImageUrl?: string
  ) => {
    setFriendStatuses((prev) => [
      {
        id: `f-me-${Date.now()}`,
        name: '나(유진)',
        timeAgo: '방금 전',
        statusText,
        avatarUrl: ASSETS.yujin,
        cardImageUrl,
      },
      ...prev.filter((item) => item.name !== '나(유진)'),
    ]);
    setCreateModalMode(null);
    setActiveTab('home');
    showToast('찐친 위젯 상태가 업데이트되었어요!');
  };

  const handleReserveAndOpenChat = (listing: Listing) => {
    if (!joinedListingIds.includes(listing.id)) {
      setJoinedListingIds((prev) => [...prev, listing.id]);
      setArchives((prev) => [
        {
          id: `join-${listing.id}`,
          dateLabel: '오늘',
          title: listing.title,
          location: listing.campus_zone,
          note: `호스트 ${listing.seller_name}님 번개 마지막 1자리에 참여했어요.`,
        },
        ...prev,
      ]);
      showToast('마지막 1자리 예약 완료! 번개 채팅방으로 이동했어요.');
    }
    setActiveChatListing(listing);
    setSelectedListing(null);
    setActiveTab('chat');
  };

  const handleSendMessage = (text: string) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: '나',
        isMe: true,
        text,
        time: `${hh}:${mm}`,
      },
    ]);
  };

  const handleToggleCheckin = () => {
    const nextState = !checkedIn;
    setCheckedIn(nextState);
    if (nextState) {
      handleSendMessage('반경 100m 현장 도착 체크인 완료했어요!');
      showToast('도착 체크인 완료! 예치금이 자동 환급되었어요.');
    }
  };

  const handleInviteFriend = (name: string) => {
    setInvitedExtraFriends((prev) =>
      prev.includes(name) ? prev : [...prev, name]
    );
  };

  // Screen 1: Onboarding / Neighborhood Verification / Widget Setup
  if (showOnboarding) {
    return (
      <OnboardingScreen
        selectedZoneIndex={selectedZoneIndex}
        onSelectZoneIndex={setSelectedZoneIndex}
        widgetEnabled={widgetEnabled}
        onToggleWidget={setWidgetEnabled}
        invitedExtraFriends={invitedExtraFriends}
        onInviteFriend={handleInviteFriend}
        onComplete={() => {
          setShowOnboarding(false);
          setActiveTab('home');
          showToast('동네 인증 및 홈 위젯 설정이 반영되었어요!');
        }}
      />
    );
  }

  // Screen 4: + Create Listing / Widget Status Modal
  if (createModalMode) {
    return (
      <>
        <CreateListingScreen
          initialMode={createModalMode}
          onClose={() => setCreateModalMode(null)}
          onSubmitListing={handleCreateListing}
          onSubmitWidgetStatus={handleCreateWidgetStatus}
        />
        <BottomNav
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setCreateModalMode(null);
            setActiveTab(tab);
          }}
          onOpenCreate={() => setCreateModalMode('listing')}
        />
      </>
    );
  }

  // Screen 3: Listing Detail Screen
  if (selectedListing) {
    return (
      <ListingDetailScreen
        listing={selectedListing}
        isJoined={joinedListingIds.includes(selectedListing.id)}
        onBack={() => setSelectedListing(null)}
        onReserveAndOpenChat={handleReserveAndOpenChat}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F6FA]">
      {toastMessage && (
        <div
          role="status"
          className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-full bg-[#111827] px-4 py-2.5 text-xs font-semibold text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      {(activeTab === 'home' || activeTab === 'lightning') && (
        <HomeFeedScreen
          mode={activeTab}
          listings={listings}
          totalListingsCount={totalListingsCount}
          loading={loading}
          errorMessage={errorMessage}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onRetryFetch={() => fetchListings(activeCategory)}
          onSelectListing={(listing) => setSelectedListing(listing)}
          onOpenCreate={(mode = 'listing') => setCreateModalMode(mode)}
          friendStatuses={friendStatuses}
          selectedZoneIndex={selectedZoneIndex}
          onSelectZoneIndex={setSelectedZoneIndex}
          onOpenOnboarding={() => setShowOnboarding(true)}
        />
      )}

      {activeTab === 'chat' && (
        <ChatCheckinScreen
          activeListing={activeChatListing ?? listings[0] ?? null}
          checkedIn={checkedIn}
          onToggleCheckin={handleToggleCheckin}
          messages={messages}
          onSendMessage={handleSendMessage}
          onBack={() => setActiveTab('home')}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileScreen
          selectedZoneIndex={selectedZoneIndex}
          widgetEnabled={widgetEnabled}
          onToggleWidget={setWidgetEnabled}
          invitedExtraFriends={invitedExtraFriends}
          onInviteFriend={handleInviteFriend}
          archives={archives}
          onOpenOnboarding={() => setShowOnboarding(true)}
        />
      )}

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setSelectedListing(null);
          setActiveTab(tab);
        }}
        onOpenCreate={() => setCreateModalMode('listing')}
      />
    </div>
  );
}
