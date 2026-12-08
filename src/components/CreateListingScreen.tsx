import { FormEvent, useState } from 'react';
import {
  Coffee,
  Dices,
  Footprints,
  Image as ImageIcon,
  Loader2,
  MapPin,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { ASSETS, CategoryValue } from '../types';

export interface CreateListingPayload {
  title: string;
  price_krw: number;
  category: CategoryValue;
  seller_name: string;
  campus_zone: string;
  urgency_badge: string;
  image_url: string;
}

interface CreateListingScreenProps {
  initialMode?: 'widget' | 'listing';
  onClose: () => void;
  onSubmitListing: (payload: CreateListingPayload) => Promise<void>;
  onSubmitWidgetStatus: (statusText: string, cardImageUrl?: string) => void;
}

const CATEGORY_OPTIONS: { value: CategoryValue; label: string }[] = [
  { value: '러닝·운동', label: '러닝·운동' },
  { value: '홀덤·보드게임', label: '홀덤·보드게임' },
  { value: '카페·전시', label: '카페·전시' },
];

const URGENCY_OPTIONS = [
  { label: '2시간 후 소멸', badge: '02:00:00 후 소멸' },
  { label: '3시간 후 소멸', badge: '03:00:00 후 소멸' },
  { label: '4시간 후 소멸', badge: '04:00:00 후 소멸' },
];

const COMFORT_TAGS = [
  '말수 적어도 OK',
  '혼자 오시는 분 환영',
  '끝나면 바로 해산',
];

function CategoryIcon({ category }: { category: CategoryValue }) {
  if (category === '러닝·운동') {
    return <Footprints className="h-4 w-4 shrink-0" />;
  }
  if (category === '홀덤·보드게임') {
    return <Dices className="h-4 w-4 shrink-0" />;
  }
  return <Coffee className="h-4 w-4 shrink-0" />;
}

export function CreateListingScreen({
  initialMode = 'listing',
  onClose,
  onSubmitListing,
  onSubmitWidgetStatus,
}: CreateListingScreenProps) {
  const [mode, setMode] = useState<'widget' | 'listing'>(initialMode);

  // Supabase listings form fields
  const [category, setCategory] = useState<CategoryValue>('홀덤·보드게임');
  const [title, setTitle] = useState('');
  const [campusZone, setCampusZone] = useState('');
  const [sellerName, setSellerName] = useState('유진');
  const [urgencyBadge, setUrgencyBadge] = useState('03:00:00 후 소멸');
  const [priceKrw, setPriceKrw] = useState<number>(12000);
  const [imageUrl, setImageUrl] = useState('');

  // Extra UI state matching Screen 4
  const [headcount, setHeadcount] = useState(4);
  const [selectedTags, setSelectedTags] = useState<string[]>([
    '말수 적어도 OK',
    '혼자 오시는 분 환영',
    '끝나면 바로 해산',
  ]);
  const [visibility, setVisibility] = useState<'neighborhood' | 'friends'>(
    'neighborhood'
  );
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // Widget status mode state
  const [widgetText, setWidgetText] = useState('합정 카페에서 디카페인 수혈 중');
  const [widgetPhoto, setWidgetPhoto] = useState<string>(ASSETS.seongsuCafe);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const handleListingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedTitle = title.trim();
    const trimmedZone = campusZone.trim();
    const trimmedSeller = sellerName.trim() || '유진';

    if (!trimmedTitle) {
      setFormError('번개 제목을 입력해 주세요.');
      return;
    }
    if (!trimmedZone) {
      setFormError('만나는 장소를 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitListing({
        title: trimmedTitle,
        price_krw: Math.max(0, Math.round(Number(priceKrw) || 0)),
        category,
        seller_name: trimmedSeller,
        campus_zone: trimmedZone,
        urgency_badge: urgencyBadge,
        image_url: imageUrl.trim(),
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : '등록 중 오류가 발생했습니다. 다시 시도해 주세요.';
      setFormError(msg);
      setSubmitting(false);
    }
  };

  const handleWidgetSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!widgetText.trim()) {
      setFormError('지금 내 상태를 한 줄로 적어주세요.');
      return;
    }
    onSubmitWidgetStatus(widgetText.trim(), widgetPhoto || undefined);
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-black/[0.04] bg-[#F5F6FA]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 md:px-6">
          <h1 className="text-lg font-bold tracking-tight text-[#111827]">
            10초 만에 가볍게 올리기
          </h1>
          <button
            type="button"
            aria-label="닫기"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm ring-1 ring-black/[0.05] hover:bg-[#F9FAFB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-4 md:px-6">
        {/* Segmented Mode Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-[#EAECEF] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('widget');
              setFormError(null);
            }}
            className={`min-h-[42px] rounded-xl px-3 text-xs font-semibold transition-all sm:text-sm ${
              mode === 'widget'
                ? 'bg-white text-[#5445F2] shadow-sm'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            찐친 위젯 상태 올리기
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('listing');
              setFormError(null);
            }}
            className={`min-h-[42px] rounded-xl px-3 text-xs font-semibold transition-all sm:text-sm ${
              mode === 'listing'
                ? 'bg-white text-[#5445F2] shadow-sm'
                : 'text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            동네 번개 2~4시간 열기
          </button>
        </div>

        {mode === 'widget' ? (
          <form onSubmit={handleWidgetSubmit} className="mt-4 space-y-4">
            <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/[0.04]">
              <h2 className="text-base font-bold text-[#111827]">
                지금 내 찐친 위젯에 띄울 한 줄
              </h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                찐친 4명의 홈 화면 위젯에만 비공개로 바로 반영돼요
              </p>

              <textarea
                rows={3}
                value={widgetText}
                onChange={(e) => setWidgetText(e.target.value)}
                placeholder="예: 한강 5km 뛸 사람? 지금 나가는 중!"
                className="mt-3 w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#5445F2] focus:bg-white focus:outline-none"
              />

              <div className="mt-4">
                <p className="text-xs font-semibold text-[#6B7280]">
                  배경 스냅 선택
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setWidgetPhoto(ASSETS.seongsuCafe)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      widgetPhoto === ASSETS.seongsuCafe
                        ? 'border-[#5445F2]'
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={ASSETS.seongsuCafe}
                      alt="카페 스냅"
                      className="h-16 w-full object-cover"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setWidgetPhoto(ASSETS.hanriverRun)}
                    className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                      widgetPhoto === ASSETS.hanriverRun
                        ? 'border-[#5445F2]'
                        : 'border-transparent'
                    }`}
                  >
                    <img
                      src={ASSETS.hanriverRun}
                      alt="한강 러닝 스냅"
                      className="h-16 w-full object-cover"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setWidgetPhoto('')}
                    className={`flex h-16 items-center justify-center rounded-xl border text-xs font-semibold ${
                      widgetPhoto === ''
                        ? 'border-[#5445F2] bg-[#EEF2FF] text-[#5445F2]'
                        : 'border-[#E5E7EB] bg-[#F9FAFB] text-[#6B7280]'
                    }`}
                  >
                    텍스트만
                  </button>
                </div>
              </div>
            </section>

            {formError && (
              <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#5445F2] px-6 text-[15px] font-bold text-white shadow-lg shadow-[#5445F2]/25 hover:bg-[#4638DC]"
            >
              찐친 위젯에 내 상태 띄우기
            </button>
          </form>
        ) : (
          <form onSubmit={handleListingSubmit} className="mt-4 space-y-4">
            {/* Section 1: Category, Title, Place, Host, Image */}
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <h2 className="text-base font-bold text-[#111827]">
                어떤 취향 번개인가요?
              </h2>

              <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
                {CATEGORY_OPTIONS.map((opt) => {
                  const active = category === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setCategory(opt.value)}
                      className={`inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                        active
                          ? 'bg-[#5445F2] text-white shadow-sm'
                          : 'border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <CategoryIcon category={opt.value} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 space-y-3.5">
                <div>
                  <label
                    htmlFor="listing-title"
                    className="block text-xs font-semibold text-[#6B7280]"
                  >
                    제목
                  </label>
                  <input
                    id="listing-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="주말 오후 합정 홀덤·보드게임 딱 1자리 구해요"
                    className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#5445F2] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="listing-zone"
                    className="block text-xs font-semibold text-[#6B7280]"
                  >
                    만나는 장소
                  </label>
                  <div className="relative mt-1.5">
                    <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5445F2]" />
                    <input
                      id="listing-zone"
                      type="text"
                      value={campusZone}
                      onChange={(e) => setCampusZone(e.target.value)}
                      placeholder="합정역 5번 출구 보드게임 카페"
                      className="min-h-[46px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#5445F2] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="listing-seller"
                      className="block text-xs font-semibold text-[#6B7280]"
                    >
                      호스트 이름
                    </label>
                    <input
                      id="listing-seller"
                      type="text"
                      value={sellerName}
                      onChange={(e) => setSellerName(e.target.value)}
                      placeholder="유진"
                      className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#5445F2] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="listing-image"
                      className="block text-xs font-semibold text-[#6B7280]"
                    >
                      이미지 URL (선택)
                    </label>
                    <div className="relative mt-1.5">
                      <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
                      <input
                        id="listing-image"
                        type="text"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://... 또는 아래 프리셋"
                        className="min-h-[44px] w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] pl-10 pr-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#5445F2] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setImageUrl(ASSETS.hanriverRun)}
                    className="rounded-lg bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] hover:bg-[#E5E7EB]"
                  >
                    + 한강 러닝 이미지 적용
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageUrl(ASSETS.seongsuCafe)}
                    className="rounded-lg bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] hover:bg-[#E5E7EB]"
                  >
                    + 카페 스냅 이미지 적용
                  </button>
                  {imageUrl && (
                    <button
                      type="button"
                      onClick={() => setImageUrl('')}
                      className="rounded-lg bg-[#FEE2E2] px-2.5 py-1 text-[11px] font-medium text-[#B91C1C]"
                    >
                      이미지 비우기
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Section 2: Disappearing Timer & Headcount */}
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <h2 className="text-base font-bold text-[#111827]">
                얼마나 띄워둘까요?
              </h2>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {URGENCY_OPTIONS.map((opt) => {
                  const active = urgencyBadge === opt.badge;
                  return (
                    <button
                      key={opt.badge}
                      type="button"
                      onClick={() => setUrgencyBadge(opt.badge)}
                      className={`min-h-[42px] rounded-full px-3 text-xs font-semibold transition-all whitespace-nowrap ${
                        active
                          ? 'bg-[#5445F2] text-white shadow-sm'
                          : 'border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#F3F4F6] pt-4">
                <div>
                  <p className="text-sm font-bold text-[#111827]">모집 인원</p>
                  <p className="text-xs text-[#6B7280]">소규모 2~6명</p>
                </div>

                <div className="flex items-center gap-3 rounded-full bg-[#F5F6FA] p-1">
                  <button
                    type="button"
                    aria-label="인원 줄이기"
                    onClick={() => setHeadcount((n) => Math.max(2, n - 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm hover:bg-[#F9FAFB]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[40px] text-center text-sm font-bold text-[#111827] tabular-nums">
                    {headcount}명
                  </span>
                  <button
                    type="button"
                    aria-label="인원 늘리기"
                    onClick={() => setHeadcount((n) => Math.min(6, n + 1))}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5445F2] text-white shadow-sm hover:bg-[#4638DC]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* Section 3: Comfort Tags, Price KRW, Visibility */}
            <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
              <h2 className="text-base font-bold text-[#111827]">
                분위기 안심 태그
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {COMFORT_TAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-[#5445F2] text-white'
                          : 'border border-[#E5E7EB] bg-white text-[#374151]'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#F3F4F6] pt-4">
                <label
                  htmlFor="listing-price"
                  className="block text-sm font-bold text-[#111827]"
                >
                  참여 비용 (KRW)
                </label>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPriceKrw(5000)}
                    className={`min-h-[42px] rounded-full px-3 text-xs font-semibold transition-all ${
                      priceKrw === 5000
                        ? 'bg-[#5445F2] text-white shadow-sm'
                        : 'border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    무료(노쇼 방지 5,000원)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPriceKrw(12000)}
                    className={`min-h-[42px] rounded-full px-3 text-xs font-semibold transition-all ${
                      priceKrw === 12000
                        ? 'bg-[#5445F2] text-white shadow-sm'
                        : 'border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    더치페이: 12,000원
                  </button>
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <input
                    id="listing-price"
                    type="number"
                    min={0}
                    step={500}
                    value={priceKrw}
                    onChange={(e) => setPriceKrw(Number(e.target.value))}
                    className="min-h-[44px] flex-1 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-sm font-semibold text-[#111827] tabular-nums focus:border-[#5445F2] focus:bg-white focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-[#6B7280]">
                    원 (KRW)
                  </span>
                </div>
              </div>

              <div className="mt-5 border-t border-[#F3F4F6] pt-4">
                <p className="text-sm font-bold text-[#111827]">공개 범위</p>
                <div className="mt-2.5 grid grid-cols-2 gap-1 rounded-2xl bg-[#F3F4F6] p-1">
                  <button
                    type="button"
                    onClick={() => setVisibility('neighborhood')}
                    className={`min-h-[38px] rounded-xl text-xs font-semibold transition-all ${
                      visibility === 'neighborhood'
                        ? 'bg-white text-[#5445F2] shadow-sm'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    동네 생활권 전체 공개
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibility('friends')}
                    className={`min-h-[38px] rounded-xl text-xs font-semibold transition-all ${
                      visibility === 'friends'
                        ? 'bg-white text-[#5445F2] shadow-sm'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    찐친 &amp; 친구의 친구만
                  </button>
                </div>
              </div>
            </section>

            {formError && (
              <div className="rounded-2xl bg-red-50 px-4 py-3 text-xs font-semibold text-red-700 ring-1 ring-red-200">
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#5445F2] px-6 text-[15px] font-bold text-white shadow-lg shadow-[#5445F2]/25 transition-all active:scale-[0.99] hover:bg-[#4638DC] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Supabase에 번개 띄우는 중...</span>
                </>
              ) : (
                <span>지금 바로 동네 번개 띄우기</span>
              )}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
