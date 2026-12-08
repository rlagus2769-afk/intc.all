import { useState } from 'react';
import {
  Check,
  Lock,
  MapPin,
  MessageCircle,
  Plus,
  Zap,
} from 'lucide-react';
import { ASSETS, NEIGHBORHOOD_ZONES } from '../types';

interface OnboardingScreenProps {
  selectedZoneIndex: number;
  onSelectZoneIndex: (index: number) => void;
  widgetEnabled: boolean;
  onToggleWidget: (enabled: boolean) => void;
  invitedExtraFriends: string[];
  onInviteFriend: (name: string) => void;
  onComplete: () => void;
}

const EXTRA_FRIEND_POOL = ['현우', '수빈'];

export function OnboardingScreen({
  selectedZoneIndex,
  onSelectZoneIndex,
  widgetEnabled,
  onToggleWidget,
  invitedExtraFriends,
  onInviteFriend,
  onComplete,
}: OnboardingScreenProps) {
  const [showZonePicker, setShowZonePicker] = useState(false);
  const [inviteToast, setInviteToast] = useState<string | null>(null);

  const currentZone = NEIGHBORHOOD_ZONES[selectedZoneIndex] ?? NEIGHBORHOOD_ZONES[0];
  const connectedCount = 3 + invitedExtraFriends.length;

  const handleKakaoInvite = () => {
    const nextFriend = EXTRA_FRIEND_POOL.find(
      (name) => !invitedExtraFriends.includes(name)
    );
    if (nextFriend) {
      onInviteFriend(nextFriend);
      setInviteToast(`${nextFriend}님에게 카카오톡 위젯 초대장을 보냈어요.`);
    } else {
      setInviteToast('5명의 찐친 서클 연결이 모두 완료되었어요.');
    }
    window.setTimeout(() => setInviteToast(null), 2600);
  };

  const handleSlotInvite = (slotIndex: number) => {
    const candidate = EXTRA_FRIEND_POOL[slotIndex];
    if (!candidate) return;
    if (!invitedExtraFriends.includes(candidate)) {
      onInviteFriend(candidate);
      setInviteToast(`${candidate}님이 찐친 위젯 서클에 연결되었어요.`);
      window.setTimeout(() => setInviteToast(null), 2600);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA] pb-28">
      <div className="mx-auto max-w-5xl px-4 pt-5 md:px-8 md:pt-8">
        {/* Top Brand & Step Progress */}
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5445F2] text-white shadow-sm shadow-[#5445F2]/25">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#111827]">
              모먼트팟
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="h-2 w-24 overflow-hidden rounded-full bg-[#E5E7EB]">
              <div className="h-full w-full rounded-full bg-[#5445F2]" />
            </div>
            <span className="tabular-nums text-xs font-semibold text-[#5445F2]">
              3/3
            </span>
          </div>
        </header>

        {/* Hero Copy */}
        <section className="mt-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] md:text-3xl">
            팔로워 0명, 좋아요 눈치 0%
          </h1>
          <p className="mt-1.5 text-sm text-[#6B7280] md:text-base">
            딱 내 찐친과 동네 취향만 가볍게 나눠요
          </p>
        </section>

        {/* Responsive Grid for Onboarding Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Card 1: Neighborhood Verification */}
          <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#15803D]">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                동네 GPS 인증 완료
              </span>
              <button
                type="button"
                onClick={() => setShowZonePicker((prev) => !prev)}
                className="min-h-[36px] rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#374151] transition-colors hover:bg-[#F9FAFB]"
              >
                동네 변경
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-[#5445F2]" />
              <p className="text-[15px] font-bold text-[#111827]">
                {currentZone.full}
              </p>
            </div>

            {showZonePicker && (
              <div className="mt-3 space-y-1.5 border-t border-[#F3F4F6] pt-3">
                {NEIGHBORHOOD_ZONES.map((zone, idx) => (
                  <button
                    key={zone.short}
                    type="button"
                    onClick={() => {
                      onSelectZoneIndex(idx);
                      setShowZonePicker(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      idx === selectedZoneIndex
                        ? 'bg-[#5445F2]/10 text-[#5445F2]'
                        : 'bg-[#F9FAFB] text-[#4B5563] hover:bg-[#F3F4F6]'
                    }`}
                  >
                    <span>{zone.full}</span>
                    {idx === selectedZoneIndex && (
                      <Check className="h-4 w-4 text-[#5445F2]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* Card 3 (Placed in right col on desktop, 3rd on mobile): Invite Best Friends */}
          <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] lg:order-3 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#111827]">
                찐친 3~5명 초대
              </h2>
              <span className="tabular-nums text-xs font-semibold text-[#5445F2]">
                {connectedCount}/5명 연결
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-4">
              {[
                { name: '서연', img: ASSETS.seoyeon },
                { name: '민준', img: ASSETS.minjun },
                { name: '지우', img: ASSETS.jiwoo },
              ].map((friend) => (
                <div key={friend.name} className="flex flex-col items-center gap-1.5">
                  <div className="h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#5445F2] ring-offset-2 sm:h-16 sm:w-16">
                    <img
                      src={friend.img}
                      alt={friend.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="text-xs font-medium text-[#374151]">
                    {friend.name}
                  </span>
                </div>
              ))}

              {EXTRA_FRIEND_POOL.map((candidate, idx) => {
                const isConnected = invitedExtraFriends.includes(candidate);
                return (
                  <button
                    key={candidate}
                    type="button"
                    onClick={() => handleSlotInvite(idx)}
                    className="flex flex-col items-center gap-1.5 focus-visible:outline-none"
                  >
                    {isConnected ? (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#5445F2]/10 text-sm font-bold text-[#5445F2] ring-2 ring-[#5445F2] ring-offset-2 sm:h-16 sm:w-16">
                        {candidate}
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[#D1D5DB] bg-[#F5F6FA] text-[#6B7280] transition-colors hover:border-[#5445F2] hover:text-[#5445F2] sm:h-16 sm:w-16">
                        <Plus className="h-5 w-5" />
                      </div>
                    )}
                    <span className="text-xs font-medium text-[#6B7280]">
                      {isConnected ? candidate : '초대'}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleKakaoInvite}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#F3F4F6] px-4 py-3 text-sm font-semibold text-[#111827] transition-colors hover:bg-[#E5E7EB]"
            >
              <MessageCircle className="h-4 w-4 fill-[#5445F2] text-[#5445F2]" />
              카카오톡으로 찐친 초대하기
            </button>

            {inviteToast && (
              <p className="mt-2.5 text-center text-xs font-medium text-[#5445F2]">
                {inviteToast}
              </p>
            )}
          </section>

          {/* Card 2: Home Screen Widget Preview */}
          <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] lg:order-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#111827]">
                홈 화면 위젯 미리보기
              </h2>
              <span className="rounded-full bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-semibold text-[#5445F2]">
                4x2 위젯
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-[#F8F9FC] p-3.5 ring-1 ring-black/[0.03]">
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span className="font-medium">
                  모먼트팟 · 찐친 {connectedCount + 1}명 실시간
                </span>
                <span className="text-[11px] font-semibold text-[#15803D]">
                  {widgetEnabled ? '실시간 연결' : '위젯 꺼짐'}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="relative h-24 overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.05]">
                  <img
                    src={ASSETS.seongsuCafe}
                    alt="성수 카페 멍"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <p className="absolute bottom-2 left-2.5 text-xs font-semibold text-white">
                    성수 카페 멍
                  </p>
                </div>

                <div className="relative h-24 overflow-hidden rounded-xl bg-white ring-1 ring-black/[0.05]">
                  <img
                    src={ASSETS.hanriverRun}
                    alt="여의도 러닝 중"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <p className="absolute bottom-2 left-2.5 text-xs font-semibold text-white">
                    여의도 러닝 중
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-[#F3F0FF] px-3.5 py-2.5 text-xs font-medium text-[#5445F2]">
              <Lock className="h-3.5 w-3.5 shrink-0" />
              <span>찐친 외 외부인에게는 절대 비공개</span>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#F3F4F6] pt-4">
              <span className="text-sm font-semibold text-[#111827]">
                홈 화면에 위젯 바로 추가
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={widgetEnabled}
                onClick={() => onToggleWidget(!widgetEnabled)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
                  widgetEnabled ? 'bg-[#5445F2]' : 'bg-[#D1D5DB]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    widgetEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Fixed Bottom Primary CTA */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.05] bg-white/90 px-4 py-3.5 backdrop-blur-md">
        <div className="mx-auto max-w-5xl md:px-4">
          <button
            type="button"
            onClick={onComplete}
            className="flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-[#5445F2] px-6 text-[15px] font-bold text-white shadow-lg shadow-[#5445F2]/25 transition-transform active:scale-[0.99] hover:bg-[#4638DC]"
          >
            위젯 켜고 모먼트팟 시작하기
          </button>
        </div>
      </div>
    </div>
  );
}
