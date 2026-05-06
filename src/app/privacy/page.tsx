import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-6">🔒 개인정보처리방침</h1>

          <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">1. 개인정보의 수집 및 이용</h2>
              <p>라이트온 플러스 랩(이하 &quot;회사&quot;)은 반응속도 챔피언 서비스(이하 &quot;서비스&quot;) 제공을 위해 최소한의 개인정보를 수집합니다.</p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
                <li>Google 로그인 시: 이름, 이메일, 프로필 사진</li>
                <li>게스트 이용 시: 수집하는 개인정보 없음</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">2. 개인정보의 보유 및 이용기간</h2>
              <p>이용자의 개인정보는 서비스 이용 기간 동안 보유하며, 탈퇴 시 즉시 파기합니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">3. 데이터 저장</h2>
              <p>게임 기록, 업적, 설정 등의 데이터는 사용자의 기기(브라우저)에 로컬로 저장됩니다. 회사의 서버에 전송되지 않습니다.</p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
                <li>IndexedDB를 통한 로컬 저장</li>
                <li>브라우저 데이터 삭제 시 기록도 함께 삭제됩니다</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">4. 개인정보의 제3자 제공</h2>
              <p>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 단, 법령에 의한 경우는 예외로 합니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">5. 쿠키 및 광고</h2>
              <p>서비스는 Google AdSense 광고를 포함할 수 있으며, 이 경우 Google의 쿠키 정책이 적용됩니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">6. 이용자의 권리</h2>
              <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
                <li>설정 페이지에서 언제든지 데이터를 삭제할 수 있습니다</li>
                <li>Google 로그인 해제를 통해 연동을 취소할 수 있습니다</li>
                <li>개인정보 관련 문의: support@lightonpluslab.com</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">7. 개인정보보호 책임자</h2>
              <ul className="list-none mt-2 space-y-1 text-slate-400">
                <li>성명: 박승혁</li>
                <li>직위: 대표</li>
                <li>이메일: support@lightonpluslab.com</li>
                <li>전화: 070-8098-5734</li>
              </ul>
            </section>

            <div className="pt-4 text-xs text-slate-500">
              <p>시행일: 2026년 1월 1일</p>
              <p className="mt-2">라이트온 플러스 랩</p>
              <p>사업자등록번호: 229-15-70907</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
