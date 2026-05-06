import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-6">📋 이용약관</h1>

          <div className="space-y-6 text-sm text-slate-300 leading-relaxed">
            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제1조 (목적)</h2>
              <p>이 약관은 라이트온 플러스 랩(이하 &quot;회사&quot;)이 제공하는 반응속도 챔피언 서비스(이하 &quot;서비스&quot;)의 이용과 관련하여 회사와 이용자 간의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제2조 (정의)</h2>
              <p>1. &quot;서비스&quot;란 회사가 제공하는 반응속도 측정 및 게임 서비스를 말합니다.</p>
              <p>2. &quot;이용자&quot;란 이 약관에 따라 서비스를 이용하는 자를 말합니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제3조 (서비스의 제공)</h2>
              <p>회사는 다음과 같은 서비스를 제공합니다:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
                <li>반응속도 측정 게임 (클래식, 두더지 잡기, 순서대로 터치)</li>
                <li>게임 기록 저장 및 통계</li>
                <li>리더보드 및 업적 시스템</li>
                <li>일일 챌린지</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제4조 (이용자의 의무)</h2>
              <p>이용자는 서비스를 이용함에 있어 다음 행위를 해서는 안 됩니다:</p>
              <ul className="list-disc list-inside mt-2 space-y-1 text-slate-400">
                <li>서비스의 안정적 운영을 방해하는 행위</li>
                <li>부정한 방법으로 기록을 조작하는 행위</li>
                <li>타인의 개인정보를 침해하는 행위</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제5조 (면책사항)</h2>
              <p>회사는 무료로 제공하는 서비스와 관련하여 이용자에게 발생한 손해에 대해 책임을 지지 않습니다. 단, 회사의 고의 또는 중과실에 의한 경우는 예외로 합니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제6조 (개인정보)</h2>
              <p>회사는 이용자의 개인정보를 개인정보처리방침에 따라 보호합니다. 자세한 내용은 개인정보처리방침을 참조하시기 바랍니다.</p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-white mb-2">제7조 (약관의 변경)</h2>
              <p>회사는 필요한 경우 약관을 변경할 수 있으며, 변경된 약관은 서비스 내 공지를 통해 안내합니다.</p>
            </section>

            <div className="pt-4 text-xs text-slate-500">
              <p>시행일: 2026년 1월 1일</p>
              <p className="mt-2">라이트온 플러스 랩</p>
              <p>대표: 박승혁</p>
              <p>사업자등록번호: 229-15-70907</p>
              <p>이메일: support@lightonpluslab.com</p>
              <p>전화: 070-8098-5734</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
