import { BookOpen, Home, MessageSquare, Plus, Zap } from 'lucide-react';
import { TabKey } from '../types';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  onOpenCreate: () => void;
}

export function BottomNav({
  activeTab,
  onSelectTab,
  onOpenCreate,
}: BottomNavProps) {
  return (
    <nav
      aria-label="주요 메뉴"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-black/[0.06] bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto grid h-16 max-w-xl grid-cols-5 items-center px-2">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
            activeTab === 'home' ? 'text-[#5445F2]' : 'text-[#6B7280] hover:text-[#111827]'
          }`}
        >
          <Home
            className={`h-5 w-5 ${activeTab === 'home' ? 'fill-[#5445F2]/15' : ''}`}
          />
          <span className="text-[11px] font-semibold">홈</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('lightning')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
            activeTab === 'lightning'
              ? 'text-[#5445F2]'
              : 'text-[#6B7280] hover:text-[#111827]'
          }`}
        >
          <Zap
            className={`h-5 w-5 ${
              activeTab === 'lightning' ? 'fill-[#5445F2]/15' : ''
            }`}
          />
          <span className="text-[11px] font-semibold">번개</span>
        </button>

        <div className="flex items-center justify-center">
          <button
            type="button"
            aria-label="새 번개 또는 위젯 상태 올리기"
            onClick={onOpenCreate}
            className="-mt-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF5A36] text-white shadow-lg shadow-[#FF5A36]/35 ring-4 ring-white transition-transform active:scale-95 hover:bg-[#EA4B28]"
          >
            <Plus className="h-7 w-7 stroke-[2.5]" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('chat')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
            activeTab === 'chat' ? 'text-[#5445F2]' : 'text-[#6B7280] hover:text-[#111827]'
          }`}
        >
          <MessageSquare
            className={`h-5 w-5 ${activeTab === 'chat' ? 'fill-[#5445F2]/15' : ''}`}
          />
          <span className="text-[11px] font-semibold">채팅</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors ${
            activeTab === 'profile'
              ? 'text-[#5445F2]'
              : 'text-[#6B7280] hover:text-[#111827]'
          }`}
        >
          <BookOpen
            className={`h-5 w-5 ${
              activeTab === 'profile' ? 'fill-[#5445F2]/15' : ''
            }`}
          />
          <span className="text-[11px] font-semibold">내 기록</span>
        </button>
      </div>
    </nav>
  );
}
