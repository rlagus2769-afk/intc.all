import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Coffee,
  Dices,
  Footprints,
  MapPin,
  Share2,
  UserPlus,
} from 'lucide-react';
import { ASSETS, Listing } from '../types';

interface ListingDetailScreenProps {
  listing: Listing;
  isJoined: boolean;
  onBack: () => void;
  onReserveAndOpenChat: (listing: Listing) => void;
}

function CategoryMarkerIcon({ category }: { category: string }) {
  if (category.includes('러닝')) {
    return <Footprints className="h-5 w-5 text-white" />;
  }
  if (category.includes('홀덤') || category.includes('보드')) {
    return <Dices className="h-5 w-5 text-white" />;
  }
  return <Coffee className="h-5 w-5 text-white" />;
}

export function ListingDetailScreen({
  listing,
  isJoined,
  onBack,
  onReserveAndOpenChat,
}: ListingDetailScreenProps) {
  const [payMethod, setPayMethod] = useState<'toss' | 'kakao'>('toss');
  const [shareCopied, setShareCopied] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(
          `[모먼트팟] ${listing.title} (${listing.campus_zone})`
        );
      }
    } catch {
      // Ignore clipboard permission errors in sandboxed iframes
    }
    setShareCopied(true);
    window.setTimeout(() => setShareCopied(false), 2200);
  };

  const hasValidImage = Boolean(listing.image_url?.trim()) && !imageError;

  return (
    <div className="min-h-screen bg-[#F5F6FA] pb-28">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-black/[0.04] bg-[#F5F6FA]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 md:px-8">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="뒤로가기"
              onClick={onBack}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm ring-1 ring-black/[0.05] hover:bg-[#F9FAFB]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="공유하기"
              onClick={handleShare}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm ring-1 ring-black/[0.05] hover:bg-[#F9FAFB]"
            >
              <Share2 className="h-4 w-4" />
            </button>
            {shareCopied && (
              <span className="text-xs font-semibold text-[#5445F2]">
                링크 복사됨
              </span>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-3 py-1.5 text-xs font-bold text-white tabular-nums whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 shrink-0" />
            {listing.urgency_badge} · {isJoined ? '참여 확정' : '딱 1자리 남음'}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-5 md:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Column: Hero & Safety Rules */}
          <div className="space-y-4 lg:col-span-7">
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <h1 className="text-xl font-bold leading-snug text-[#111827] md:text-2xl">
                {listing.title}
              </h1>

              <div className="mt-3.5 space-y-2 text-sm text-[#374151]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-[#5445F2]" />
                  <span>오늘 저녁 · {listing.urgency_badge}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[#5445F2]" />
                  <span>{listing.campus_zone}</span>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC]">
                {hasValidImage ? (
                  <div className="relative h-44 w-full">
                    <img
                      src={listing.image_url}
                      alt={listing.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#111827] shadow-sm">
                      <MapPin className="h-3.5 w-3.5 text-[#5445F2]" />
                      <span>{listing.campus_zone}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative flex h-36 w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_center,_#EEF2FF_0%,_#F8FAFC_70%)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5445F2] shadow-md shadow-[#5445F2]/25">
                      <CategoryMarkerIcon category={listing.category} />
                    </div>
                    <span className="text-xs font-medium text-[#6B7280]">
                      {listing.campus_zone} 반경 100m 체크인 구역
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Safety Rules */}
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <h2 className="text-base font-bold text-[#111827]">
                부담 제로 안심 규칙
              </h2>
              <ul className="mt-3.5 space-y-2.5 text-sm text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5445F2] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>참가자 89%가 혼자 처음 왔어요</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5445F2] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>모임만 하고 뒤풀이 없이 쿨하게 해산</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#5445F2] text-white">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>모임 종료 2시간 뒤 채팅방 자동 소멸</span>
                </li>
              </ul>
            </section>
          </div>

          {/* Right Column: Seating & Settlement */}
          <div className="space-y-4 lg:col-span-5">
            {/* Real-time Seating */}
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#111827] tabular-nums">
                  현재 {isJoined ? '4/4명' : '3/4명'} 참여 중
                </h2>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    isJoined
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#FFEAE5] text-[#C2410C]'
                  }`}
                >
                  {isJoined ? '참여 완료' : '1자리 남음'}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                <div className="flex flex-col items-center">
                  <img
                    src={ASSETS.minjun}
                    alt={listing.seller_name}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full object-cover ring-1 ring-black/[0.08]"
                  />
                  <span className="mt-2 truncate text-xs font-bold text-[#111827]">
                    {listing.seller_name} (호스트)
                  </span>
                  <span className="tabular-nums text-[11px] text-[#6B7280]">
                    매너 38.5°C
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <img
                    src={ASSETS.seoyeon}
                    alt="서연"
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full object-cover ring-1 ring-black/[0.08]"
                  />
                  <span className="mt-2 text-xs font-semibold text-[#111827]">
                    서연
                  </span>
                  <span className="text-[11px] text-[#5445F2]">혼자 참여</span>
                </div>

                <div className="flex flex-col items-center">
                  <img
                    src={ASSETS.jiwoo}
                    alt="지우"
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full object-cover ring-1 ring-black/[0.08]"
                  />
                  <span className="mt-2 text-xs font-semibold text-[#111827]">
                    지우
                  </span>
                  <span className="text-[11px] text-[#5445F2]">혼자 참여</span>
                </div>

                <div className="flex flex-col items-center">
                  {isJoined ? (
                    <>
                      <img
                        src={ASSETS.yujin}
                        alt="나 (유진)"
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-full object-cover ring-2 ring-[#5445F2]"
                      />
                      <span className="mt-2 text-xs font-bold text-[#5445F2]">
                        나 (유진)
                      </span>
                      <span className="text-[11px] text-[#15803D]">참여 확정</span>
                    </>
                  ) : (
                    <>
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#FF5A36] bg-[#FFF5F2] text-[#FF5A36]">
                        <UserPlus className="h-5 w-5" />
                      </div>
                      <span className="mt-2 text-xs font-bold text-[#C2410C]">
                        마지막 1자리
                      </span>
                    </>
                  )}
                </div>
              </div>
            </section>

            {/* Deposit / Settlement */}
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-[#111827] tabular-nums">
                  {listing.price_krw === 0
                    ? '참여 비용 무료'
                    : listing.price_krw <= 5000
                      ? `노쇼 방지 예치금 ${listing.price_krw.toLocaleString()}원`
                      : `참여 비용 ${listing.price_krw.toLocaleString()}원`}
                </h2>
                <span className="rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-semibold text-[#15803D]">
                  {listing.price_krw <= 5000 ? '100% 환급' : '더치페이'}
                </span>
              </div>

              <p className="mt-2 text-xs text-[#6B7280]">
                {listing.price_krw === 0
                  ? '부담 없이 바로 참여하고 채팅방에서 인사해요'
                  : listing.price_krw <= 5000
                    ? `현장 도착 GPS 체크인 즉시 ${listing.price_krw.toLocaleString()}원 100% 자동 환급`
                    : '모임 현장에서 체크인 완료 후 간편 정산돼요'}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPayMethod('toss')}
                  className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-all ${
                    payMethod === 'toss'
                      ? 'bg-[#5445F2] text-white shadow-sm'
                      : 'border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {payMethod === 'toss' && (
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  )}
                  토스페이
                </button>
                <button
                  type="button"
                  onClick={() => setPayMethod('kakao')}
                  className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-all ${
                    payMethod === 'kakao'
                      ? 'bg-[#5445F2] text-white shadow-sm'
                      : 'border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F9FAFB]'
                  }`}
                >
                  {payMethod === 'kakao' && (
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  )}
                  카카오페이
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Bottom Sticky Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.05] bg-white/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 md:px-4">
          <div className="shrink-0">
            <p className="text-base font-bold text-[#111827] tabular-nums">
              {listing.price_krw === 0
                ? '무료 참여'
                : listing.price_krw <= 5000
                  ? `예치금 ${listing.price_krw.toLocaleString()}원`
                  : `${listing.price_krw.toLocaleString()}원`}
            </p>
            <p className="text-[11px] text-[#6B7280]">
              {listing.price_krw <= 5000 ? '체크인 시 전액 환급' : '만나서 간편 정산'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onReserveAndOpenChat(listing)}
            className="flex min-h-[48px] flex-1 items-center justify-center rounded-2xl bg-[#FF5A36] px-6 text-sm font-bold text-white shadow-lg shadow-[#FF5A36]/25 transition-transform active:scale-[0.99] hover:bg-[#EA4B28] sm:max-w-xs"
          >
            {isJoined ? '번개 채팅방 & 체크인 열기' : '지금 마지막 1자리 잡기'}
          </button>
        </div>
      </div>
    </div>
  );
}
