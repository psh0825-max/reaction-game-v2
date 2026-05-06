import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900/50 border-t border-white/5 py-8 pb-24 md:pb-8">
      <div className="max-w-lg mx-auto px-4 text-center text-xs text-slate-500 space-y-3">
        <div className="flex justify-center gap-4">
          <Link href="/terms" className="hover:text-slate-300 transition-colors">이용약관</Link>
          <Link href="/privacy" className="hover:text-slate-300 transition-colors">개인정보처리방침</Link>
        </div>
        <div className="space-y-1">
          <p>라이트온 플러스 랩 | 대표: 박승혁</p>
          <p>사업자등록번호: 229-15-70907</p>
          <p>이메일: support@lightonpluslab.com | 전화: 070-8098-5734</p>
        </div>
        <p>© 2026 LightOn Plus Lab. All rights reserved.</p>
      </div>
    </footer>
  );
}
