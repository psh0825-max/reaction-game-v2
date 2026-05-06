// Google AdSense 광고 슬롯 (준비용)
// 실제 배포 시 data-ad-client, data-ad-slot 값을 입력하세요.

interface AdSlotProps {
  className?: string;
  slot?: string;
  format?: 'auto' | 'rectangle' | 'horizontal';
}

export default function AdSlot({ className = '', slot = 'XXXXXXXXXX', format = 'auto' }: AdSlotProps) {
  return (
    <div className={`w-full flex justify-center my-4 ${className}`}>
      {/* Google AdSense 광고 슬롯 */}
      {/* 
      <ins className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      */}
      <div className="bg-slate-800/30 border border-dashed border-slate-700 rounded-xl py-4 px-8 text-slate-600 text-xs text-center w-full max-w-sm">
        광고 영역 ({format})
      </div>
    </div>
  );
}
