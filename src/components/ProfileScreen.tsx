import { Lock, Plus, Settings, ShieldCheck } from 'lucide-react';
import { ASSETS, ArchiveEntry, NEIGHBORHOOD_ZONES } from '../types';

interface ProfileScreenProps {
  selectedZoneIndex: number;
  widgetEnabled: boolean;
  onToggleWidget: (enabled: boolean) => void;
  invitedExtraFriends: string[];
  onInviteFriend: (name: string) => void;
  archives: ArchiveEntry[];
  onOpenOnboarding: () => void;
}

export function ProfileScreen({
  selectedZoneIndex,
  widgetEnabled,
  onToggleWidget,
  invitedExtraFriends,
  onInviteFriend,
  archives,
  onOpenOnboarding,
}: ProfileScreenProps) {
  const currentZone = NEIGHBORHOOD_ZONES[selectedZoneIndex] ?? NEIGHBORHOOD_ZONES[0];

  const baseFriends = [
    { name: '서연', avatar: ASSETS.seoyeon },
    { name: '민준', avatar: ASSETS.minjun },
    { name: '지우', avatar: ASSETS.jiwoo },
  ];
  const circleCount = baseFriends.length + 1 + invitedExtraFriends.length;

  return (
    <div className="min-h-screen bg-[#F5F6FA] pb-28">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-black/[0.04] bg-[#F5F6FA]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 md:px-8">
          <h1 className="text-xl font-bold tracking-tight text-[#111827]">
            내 취향 기록
          </h1>
          <button
            type="button"
            aria-label="동네 인증 및 위젯 설정"
            onClick={onOpenOnboarding}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111827] shadow-sm ring-1 ring-black/[0.05] hover:bg-[#F9FAFB]"
          >
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 pt-4 md:px-8">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Profile Summary Card */}
          <section className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] lg:col-span-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-[#5445F2] ring-offset-2">
                <img
                  src={ASSETS.yujin}
                  alt="유진 프로필"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xl font-bold text-[#111827]">유진</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2.5 py-1 text-xs font-semibold text-[#5445F2]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {currentZone.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-medium text-[#6B7280]">
                  #한강러닝 #보드게임 #디카페인
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-[#F3F4F6] pt-4 text-center">
              <div className="rounded-2xl bg-[#F5F6FA] px-2 py-3">
                <p className="text-[11px] font-medium text-[#6B7280]">매너온도</p>
                <p className="mt-1 text-base font-bold text-[#5445F2] tabular-nums">
                  38.5°C
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F6FA] px-2 py-3">
                <p className="text-[11px] font-medium text-[#6B7280]">
                  약속 이행률
                </p>
                <p className="mt-1 text-base font-bold text-[#111827] tabular-nums">
                  100%
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F6FA] px-2 py-3">
                <p className="text-[11px] font-medium text-[#6B7280]">노쇼</p>
                <p className="mt-1 text-base font-bold text-[#111827] tabular-nums">
                  0회
                </p>
              </div>
            </div>
          </section>

          {/* Best Friend Widget Circle */}
          <section className="flex flex-col justify-between rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] lg:col-span-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#111827] tabular-nums">
                내 찐친 위젯 서클 · {Math.min(circleCount, 5)}/5명
              </h2>
              <button
                type="button"
                onClick={() => onToggleWidget(!widgetEnabled)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                  widgetEnabled
                    ? 'bg-[#EEF2FF] text-[#5445F2]'
                    : 'bg-[#F3F4F6] text-[#6B7280]'
                }`}
              >
                {widgetEnabled ? '위젯 ON' : '위젯 OFF'}
              </button>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2 text-center">
              {baseFriends.map((friend) => (
                <div key={friend.name} className="flex flex-col items-center gap-1.5">
                  <div className="relative">
                    <img
                      src={friend.avatar}
                      alt={friend.name}
                      referrerPolicy="no-referrer"
                      className="h-13 w-13 rounded-full object-cover ring-2 ring-[#5445F2]"
                    />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]" />
                  </div>
                  <span className="text-xs font-medium text-[#111827]">
                    {friend.name}
                  </span>
                </div>
              ))}

              <div className="flex flex-col items-center gap-1.5">
                <div className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#EEF2FF] text-xs font-bold text-[#5445F2] ring-2 ring-[#5445F2]">
                  현우
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]" />
                </div>
                <span className="text-xs font-medium text-[#111827]">현우</span>
              </div>

              {invitedExtraFriends.includes('수빈') ? (
                <div className="flex flex-col items-center gap-1.5">
                  <div className="relative flex h-13 w-13 items-center justify-center rounded-full bg-[#EEF2FF] text-xs font-bold text-[#5445F2] ring-2 ring-[#5445F2]">
                    수빈
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#16A34A]" />
                  </div>
                  <span className="text-xs font-medium text-[#111827]">수빈</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onInviteFriend('수빈')}
                  className="flex flex-col items-center gap-1.5"
                >
                  <div className="flex h-13 w-13 items-center justify-center rounded-full border border-dashed border-[#D1D5DB] bg-[#F5F6FA] text-[#6B7280] hover:border-[#5445F2] hover:text-[#5445F2]">
                    <Plus className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-[#6B7280]">
                    1명 초대
                  </span>
                </button>
              )}
            </div>
          </section>
        </div>

        {/* Private Taste Archive */}
        <section>
          <h2 className="text-base font-bold text-[#111827] md:text-lg">
            내 취향 기록 아카이브 · 나만 보는 다이어리
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            남에게 보여주지 않는 내 진짜 하루 기록
          </p>

          <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#EEF2FF] px-4 py-3 text-xs font-bold text-[#5445F2]">
            <span className="tabular-nums">
              12월 완료한 번개 {archives.length + 3}회 · 찐친 상태 28개
            </span>
            <Lock className="h-4 w-4 shrink-0" />
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            {archives.map((entry) => (
              <div
                key={entry.id}
                className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-[#111827]">
                    {entry.dateLabel} {entry.title}
                  </h3>
                  <span className="shrink-0 text-xs font-semibold text-[#5445F2]">
                    {entry.location}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B7280]">
                  {entry.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
