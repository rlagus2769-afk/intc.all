import { useState } from 'react';
import {
  Bell,
  ChevronDown,
  Clock,
  Coffee,
  Dices,
  Footprints,
  MapPin,
  Plus,
  RefreshCw,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryFilter,
  FriendWidgetStatus,
  Listing,
  NEIGHBORHOOD_ZONES,
} from '../types';

interface HomeFeedScreenProps {
  mode: 'home' | 'lightning';
  listings: Listing[];
  totalListingsCount: number;
  loading: boolean;
  errorMessage: string | null;
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  onRetryFetch: () => void;
  onSelectListing: (listing: Listing) => void;
  onOpenCreate: (initialMode?: 'widget' | 'listing') => void;
  friendStatuses: FriendWidgetStatus[];
  selectedZoneIndex: number;
  onSelectZoneIndex: (idx: number) => void;
  onOpenOnboarding: () => void;
}

function getCategoryIcon(category: string) {
  if (category.includes('러닝')) {
    return <Footprints className="h-3.5 w-3.5 shrink-0" />;
  }
  if (category.includes('홀덤') || category.includes('보드')) {
    return <Dices className="h-3.5 w-3.5 shrink-0" />;
  }
  return <Coffee className="h-3.5 w-3.5 shrink-0" />;
}

export function HomeFeedScreen({
  mode,
  listings,
  totalListingsCount,
  loading,
  errorMessage,
  activeCategory,
  onSelectCategory,
  onRetryFetch,
  onSelectListing,
  onOpenCreate,
  friendStatuses,
  selectedZoneIndex,
  onSelectZoneIndex,
  onOpenOnboarding,
}: HomeFeedScreenProps) {
  const [showZoneDropdown, setShowZoneDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const currentZone = NEIGHBORHOOD_ZONES[selectedZoneIndex] ?? NEIGHBORHOOD_ZONES[0];

  return (
    <div className="min-h-screen bg-[#F5F6FA] pb-28">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-black/[0.04] bg-[#F5F6FA]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 md:px-8">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowZoneDropdown((prev) => !prev);
                setShowNotifications(false);
              }}
              className="flex min-h-[40px] items-center gap-1.5 rounded-xl px-1.5 text-sm font-bold text-[#111827] transition-colors hover:bg-black/[0.04] whitespace-nowrap"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#5445F2]" />
              <span>{currentZone.short}</span>
              <ChevronDown className="h-4 w-4 text-[#6B7280]" />
            </button>

            {showZoneDropdown && (
              <div className="absolute left-0 top-12 z-40 w-72 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-black/[0.06]">
                {NEIGHBORHOOD_ZONES.map((zone, idx) => (
                  <button
                    key={zone.short}
                    type="button"
                    onClick={() => {
                      onSelectZoneIndex(idx);
                      setShowZoneDropdown(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium ${
                      idx === selectedZoneIndex
                        ? 'bg-[#5445F2]/10 font-semibold text-[#5445F2]'
                        : 'text-[#374151] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span>{zone.short}</span>
                    <span className="text-[11px] text-[#9CA3AF]">인증됨</span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setShowZoneDropdown(false);
                    onOpenOnboarding();
                  }}
                  className="mt-1 w-full border-t border-[#F3F4F6] px-3 py-2 text-left text-xs font-semibold text-[#5445F2] hover:bg-[#F9FAFB]"
                >
                  GPS 동네 인증 & 위젯 설정 열기
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-3 py-1.5 text-xs font-semibold text-[#5445F2] whitespace-nowrap">
              <Zap className="h-3.5 w-3.5 fill-current" />
              <span className="tabular-nums">
                방금 전 {Math.max(totalListingsCount, 14)}개 번개 성사
              </span>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-label="알림 보기"
                onClick={() => {
                  setShowNotifications((prev) => !prev);
                  setShowZoneDropdown(false);
                }}
                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm ring-1 ring-black/[0.05] transition-colors hover:bg-[#F9FAFB]"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#FF5A36]" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 z-40 w-72 rounded-2xl bg-white p-3 shadow-xl ring-1 ring-black/[0.06]">
                  <p className="text-xs font-bold text-[#111827]">
                    실시간 동네 번개 알림
                  </p>
                  <div className="mt-2 space-y-2">
                    {listings.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setShowNotifications(false);
                          onSelectListing(item);
                        }}
                        className="block w-full rounded-xl bg-[#F8F9FC] p-2.5 text-left transition-colors hover:bg-[#EEF2FF]"
                      >
                        <p className="truncate text-xs font-semibold text-[#111827]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#6B7280]">
                          {item.campus_zone} · {item.urgency_badge}
                        </p>
                      </button>
                    ))}
                    {listings.length === 0 && (
                      <p className="py-2 text-xs text-[#6B7280]">
                        새로운 동네 번개를 기다리는 중이에요.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-5 md:px-8">
        {/* Best Friends Live Widget Section (Home Mode) */}
        {mode === 'home' && (
          <section aria-label="지금 내 찐친 상태">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight text-[#111827] md:text-xl">
                지금 내 찐친 {friendStatuses.length}명은?
              </h2>
              <button
                type="button"
                onClick={() => onOpenCreate('widget')}
                className="min-h-[36px] rounded-lg px-2 text-xs font-medium text-[#6B7280] transition-colors hover:bg-black/[0.04] hover:text-[#111827]"
              >
                실시간 위젯 +
              </button>
            </div>

            <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 lg:grid-cols-4 md:overflow-visible">
              {friendStatuses.map((friend) => (
                <div
                  key={friend.id}
                  className="relative flex h-44 w-44 shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-white p-4 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] md:w-auto"
                >
                  {friend.cardImageUrl && (
                    <>
                      <img
                        src={friend.cardImageUrl}
                        alt={friend.statusText}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover opacity-15"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/70 to-white/95" />
                    </>
                  )}
                  <div className="relative flex items-center gap-2">
                    <img
                      src={friend.avatarUrl}
                      alt={friend.name}
                      referrerPolicy="no-referrer"
                      className="h-7 w-7 rounded-full object-cover ring-1 ring-[#5445F2]/30"
                    />
                    <span className="truncate text-xs font-bold text-[#111827]">
                      {friend.name} · {friend.timeAgo}
                    </span>
                  </div>
                  <p className="relative line-clamp-2 text-sm font-medium leading-snug text-[#1F2937]">
                    {friend.statusText}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Category Filter Buttons */}
        <section
          aria-label="카테고리 필터"
          className={`${mode === 'home' ? 'mt-5' : 'mt-1'}`}
        >
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => onSelectCategory(cat.value)}
                  className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#5445F2] text-white shadow-sm shadow-[#5445F2]/25'
                      : 'bg-white text-[#374151] ring-1 ring-black/[0.06] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {cat.value !== '전체' && getCategoryIcon(cat.value)}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Disappearing Neighborhood Meetups Feed */}
        <section className="mt-6" aria-label="동네 번개 리스트">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-lg font-bold tracking-tight text-[#111827] md:text-xl">
              2~4시간 뒤 사라지는 동네 번개
            </h1>
            <button
              type="button"
              onClick={onRetryFetch}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 text-xs font-medium text-[#6B7280] transition-colors hover:bg-white hover:text-[#111827]"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>새로고침</span>
            </button>
          </div>

          {errorMessage && (
            <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl bg-red-50 p-4 text-xs text-red-700 ring-1 ring-red-200 sm:flex-row sm:items-center">
              <span>데이터를 불러오는 중 문제가 발생했어요: {errorMessage}</span>
              <button
                type="button"
                onClick={onRetryFetch}
                className="shrink-0 rounded-xl bg-white px-3 py-1.5 font-semibold text-red-700 ring-1 ring-red-200 hover:bg-red-50"
              >
                다시 시도
              </button>
            </div>
          )}

          {loading && listings.length === 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-44 animate-pulse rounded-3xl bg-white p-5 ring-1 ring-black/[0.04]"
                >
                  <div className="flex justify-between gap-3">
                    <div className="h-6 w-2/3 rounded-lg bg-[#F3F4F6]" />
                    <div className="h-6 w-24 rounded-full bg-[#FFEAE5]" />
                  </div>
                  <div className="mt-4 h-4 w-3/4 rounded bg-[#F3F4F6]" />
                  <div className="mt-8 h-4 w-1/2 rounded bg-[#F3F4F6]" />
                </div>
              ))}
            </div>
          ) : listings.length === 0 ? (
            <div className="mt-4 flex flex-col items-center justify-center rounded-3xl bg-white px-6 py-12 text-center ring-1 ring-black/[0.04]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#5445F2]">
                <Zap className="h-6 w-6" />
              </div>
              <p className="mt-3 text-base font-bold text-[#111827]">
                {activeCategory === '전체'
                  ? '아직 올라온 동네 번개가 없어요'
                  : `'${activeCategory}' 번개가 아직 없어요`}
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                10초 만에 가볍게 첫 번개를 띄우고 동네 친구들과 만나보세요.
              </p>
              <button
                type="button"
                onClick={() => onOpenCreate('listing')}
                className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl bg-[#5445F2] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#4638DC]"
              >
                <Plus className="h-4 w-4" />
                <span>새 동네 번개 열기</span>
              </button>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {listings.map((listing) => {
                const hasValidImage =
                  Boolean(listing.image_url?.trim()) && !failedImages[listing.id];

                return (
                  <button
                    key={listing.id}
                    type="button"
                    onClick={() => onSelectListing(listing)}
                    className="group flex flex-col justify-between rounded-3xl bg-white p-5 text-left shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[17px] font-bold leading-snug text-[#111827] group-hover:text-[#5445F2] transition-colors">
                          {listing.title}
                        </h3>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FF5A36] px-2.5 py-1 text-[11px] font-bold text-white tabular-nums whitespace-nowrap">
                          <Clock className="h-3 w-3 shrink-0" />
                          {listing.urgency_badge}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] leading-relaxed text-[#6B7280] tabular-nums">
                            {listing.campus_zone} · 호스트 {listing.seller_name} ·{' '}
                            {listing.price_krw === 0
                              ? '무료 참여'
                              : listing.price_krw <= 5000
                                ? `예치금 ${listing.price_krw.toLocaleString()}원(체크인 시 환급)`
                                : `1인 ${listing.price_krw.toLocaleString()}원`}
                          </p>
                        </div>

                        {hasValidImage && (
                          <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F3F4F6] ring-1 ring-black/[0.05]">
                            <img
                              src={listing.image_url}
                              alt={listing.title}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [listing.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F3F4F6] pt-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EEF2FF] px-2.5 py-1 text-xs font-semibold text-[#5445F2]">
                        {getCategoryIcon(listing.category)}
                        <span>{listing.category}</span>
                      </span>
                      <span className="tabular-nums text-xs font-medium text-[#6B7280]">
                        매너 38.5°C
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
