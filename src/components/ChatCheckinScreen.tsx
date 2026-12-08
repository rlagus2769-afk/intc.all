import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Crosshair,
  Flame,
  MapPin,
  Send,
} from 'lucide-react';
import { ChatMessage, Listing } from '../types';

interface ChatCheckinScreenProps {
  activeListing: Listing | null;
  checkedIn: boolean;
  onToggleCheckin: () => void;
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  onBack: () => void;
}

const QUICK_REPLIES = [
  '저 지금 도착했어요!',
  '5분만 늦어요',
  '어디쯤 계세요?',
];

export function ChatCheckinScreen({
  activeListing,
  checkedIn,
  onToggleCheckin,
  messages,
  onSendMessage,
  onBack,
}: ChatCheckinScreenProps) {
  const [draft, setDraft] = useState('');
  const [dmOnly, setDmOnly] = useState(false);

  const meetupTitle =
    activeListing?.title ?? '오늘 저녁 8시 한강 여의도 5km 러닝';
  const meetupZone =
    activeListing?.campus_zone ?? '여의나루역 2번 출구 물빛무대 앞';
  const hostName = activeListing?.seller_name ?? '민준';
  const depositAmount = activeListing?.price_krw ?? 5000;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(draft.trim());
    setDraft('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F6FA] pb-24">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-black/[0.04] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 py-3 md:px-8">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                aria-label="뒤로가기"
                onClick={onBack}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F6FA] text-[#111827] hover:bg-[#EAECEF]"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-base font-bold text-[#111827]">
                  {meetupTitle}
                </h1>
                <div className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#FFEAE5] px-2.5 py-0.5 text-[11px] font-semibold text-[#C2410C]">
                  <Flame className="h-3 w-3 shrink-0" />
                  <span>종료 2시간 뒤 방 자동 소멸</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setDmOnly((prev) => !prev)}
              className={`min-h-[36px] shrink-0 rounded-full border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                dmOnly
                  ? 'border-[#5445F2] bg-[#5445F2] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]'
              }`}
            >
              1:1 호스트 DM
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-4 px-4 pt-4 md:grid md:grid-cols-12 md:px-8">
        {/* Live Arrival Check-in Card */}
        <section className="md:col-span-5">
          <div className="rounded-3xl bg-white p-4 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04]">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-bold leading-snug text-[#111827]">
                오늘 20:00 · {meetupZone}
              </p>
              <span className="shrink-0 rounded-full bg-[#FFEAE5] px-2.5 py-1 text-[11px] font-semibold text-[#C2410C] whitespace-nowrap">
                시작 18분 전
              </span>
            </div>

            <div className="mt-3.5 grid grid-cols-4 gap-2 text-center">
              <div className="rounded-2xl bg-[#DCFCE7] px-1.5 py-2.5">
                <p className="text-xs font-bold text-[#15803D]">{hostName}</p>
                <p className="mt-1 flex items-center justify-center gap-0.5 text-[11px] font-semibold text-[#15803D]">
                  <MapPin className="h-3 w-3 shrink-0" />
                  도착 완료
                </p>
              </div>

              <div className="rounded-2xl bg-[#EEF2FF] px-1.5 py-2.5">
                <p className="text-xs font-bold text-[#5445F2]">지수</p>
                <p className="mt-1 text-[11px] font-semibold text-[#5445F2]">
                  5분 거리
                </p>
              </div>

              <div className="rounded-2xl bg-[#F3F4F6] px-1.5 py-2.5">
                <p className="text-xs font-bold text-[#4B5563]">현우</p>
                <p className="mt-1 text-[11px] font-medium text-[#6B7280]">
                  출발함
                </p>
              </div>

              <div
                className={`rounded-2xl px-1.5 py-2.5 ${
                  checkedIn ? 'bg-[#DCFCE7]' : 'bg-[#FFEAE5]'
                }`}
              >
                <p
                  className={`text-xs font-bold ${
                    checkedIn ? 'text-[#15803D]' : 'text-[#C2410C]'
                  }`}
                >
                  나
                </p>
                <p
                  className={`mt-1 text-[11px] font-semibold ${
                    checkedIn ? 'text-[#15803D]' : 'text-[#C2410C]'
                  }`}
                >
                  {checkedIn ? '도착 완료' : '미체크인'}
                </p>
              </div>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F4F6] pt-3">
              <span className="text-xs font-medium text-[#6B7280] tabular-nums">
                {checkedIn
                  ? `예치금 ${depositAmount.toLocaleString()}원 환급 완료!`
                  : `체크인 시 ${depositAmount.toLocaleString()}원 자동 환급`}
              </span>
              <button
                type="button"
                onClick={onToggleCheckin}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3.5 text-xs font-bold text-white transition-all ${
                  checkedIn
                    ? 'bg-[#15803D] hover:bg-[#166534]'
                    : 'bg-[#5445F2] hover:bg-[#4638DC]'
                }`}
              >
                {checkedIn ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>체크인 완료</span>
                  </>
                ) : (
                  <>
                    <Crosshair className="h-3.5 w-3.5" />
                    <span>반경 100m 도착 체크인</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Chat Stream + Quick Replies + Input */}
        <section className="flex flex-1 flex-col justify-between rounded-3xl bg-white p-4 shadow-sm shadow-slate-900/[0.03] ring-1 ring-black/[0.04] md:col-span-7">
          <div className="space-y-3.5 overflow-y-auto py-2">
            {dmOnly && (
              <div className="rounded-xl bg-[#EEF2FF] px-3 py-2 text-center text-xs font-medium text-[#5445F2]">
                호스트 {hostName}님과의 1:1 DM 모드예요
              </div>
            )}

            {messages
              .filter((m) => !dmOnly || m.isMe || m.sender.includes(hostName) || m.sender.includes('호스트'))
              .map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.isMe ? 'items-end' : 'items-start'
                  }`}
                >
                  {!msg.isMe && (
                    <span className="mb-1 ml-1 text-xs font-semibold text-[#6B7280]">
                      {msg.sender}
                    </span>
                  )}
                  <div className="flex items-end gap-2">
                    {msg.isMe && (
                      <span className="tabular-nums text-[11px] text-[#9CA3AF]">
                        {msg.time}
                      </span>
                    )}
                    <div
                      className={`max-w-[270px] rounded-2xl px-4 py-2.5 text-sm leading-relaxed sm:max-w-sm ${
                        msg.isMe
                          ? 'rounded-br-md bg-[#5445F2] text-white'
                          : 'rounded-bl-md bg-[#F5F6FA] text-[#111827]'
                      }`}
                    >
                      {msg.text}
                    </div>
                    {!msg.isMe && (
                      <span className="tabular-nums text-[11px] text-[#9CA3AF]">
                        {msg.time}
                      </span>
                    )}
                  </div>
                </div>
              ))}
          </div>

          <div className="mt-4 border-t border-[#F3F4F6] pt-3">
            {/* Quick Reply Chips */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2.5">
              {QUICK_REPLIES.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => onSendMessage(reply)}
                  className="min-h-[36px] shrink-0 rounded-full border border-[#E5E7EB] bg-white px-3.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#5445F2] hover:text-[#5445F2] whitespace-nowrap"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Message Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="가볍게 메시지를 입력하세요"
                className="min-h-[46px] flex-1 rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#5445F2] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                aria-label="메시지 보내기"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5445F2] text-white shadow-sm transition-transform active:scale-95 hover:bg-[#4638DC]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
