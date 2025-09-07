import {
  CreditCard,
  Banknote,
  Smartphone,
  QrCode,
  Shield,
  Heart,
} from "lucide-react";
import Banner from "@/components/Banner";

export default function DonationGuidePage() {
  const donationMethods = [
    {
      icon: CreditCard,
      title: "온라인 계좌이체",
      description: "인터넷뱅킹, 모바일뱅킹을 통한 계좌이체",
      details: [
        "은행: 국민은행",
        "계좌번호: 123-456-789012",
        "예금주: 한소망교회",
        "이체 시 '헌금'이라고 메모해주세요",
      ],
    },
    {
      icon: Smartphone,
      title: "모바일 간편결제",
      description: "카카오페이, 네이버페이, 토스 등",
      details: [
        "QR코드 스캔으로 간편 결제",
        "실시간 결제 확인 가능",
        "영수증 자동 발급",
      ],
    },
    {
      icon: QrCode,
      title: "QR코드 결제",
      description: "스마트폰으로 QR코드를 스캔하여 결제",
      details: ["교회 내 QR코드 스캔", "금액 입력 후 결제", "즉시 결제 완료"],
    },
  ];

  const donationTypes = [
    {
      icon: Heart,
      title: "십일조",
      description: "하나님께 드리는 감사의 헌금",
      percentage: "소득의 10%",
    },
    {
      icon: Banknote,
      title: "감사헌금",
      description: "하나님의 은혜에 대한 감사 표현",
      percentage: "자유금액",
    },
    {
      icon: Shield,
      title: "선교헌금",
      description: "해외 선교사님들을 위한 후원",
      percentage: "자유금액",
    },
  ];

  return (
    <div className="min-h-screen">
      <Banner
        mainTitle="온라인 헌금 안내"
        subTitle="하나님께 드리는 헌금을 온라인으로 간편하게"
      />

      {/* 헌금 방법 안내 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">헌금 방법</h2>
            <p className="text-lg text-black">
              다양한 방법으로 헌금하실 수 있습니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {donationMethods.map((method, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md border border-gray-200"
              >
                <method.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-black mb-3 text-center">
                  {method.title}
                </h3>
                <p className="text-black mb-4 text-center">
                  {method.description}
                </p>
                <ul className="space-y-2">
                  {method.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="text-black text-sm">
                      • {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 헌금 종류 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">헌금 종류</h2>
            <p className="text-lg text-black">하나님께 드리는 다양한 헌금</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {donationTypes.map((type, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md text-center"
              >
                <type.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-black mb-3">
                  {type.title}
                </h3>
                <p className="text-black mb-4">{type.description}</p>
                <div className="bg-primary-50 p-3 rounded-lg">
                  <p className="text-primary-600 font-semibold">
                    {type.percentage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 헌금 안내사항 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">
              헌금 안내사항
            </h2>
            <p className="text-lg text-black">헌금 시 참고해주세요</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-black mb-3">
                    세금 공제
                  </h3>
                  <p className="text-black">
                    교회에서 발급하는 헌금 영수증으로 소득세 공제를 받으실 수
                    있습니다. 연말정산 시 제출해주세요.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-black mb-3">
                    개인정보 보호
                  </h3>
                  <p className="text-black">
                    헌금자의 개인정보는 헌금 관리 목적으로만 사용되며, 관련
                    법령에 따라 안전하게 보호됩니다.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-black mb-3">
                    헌금 사용처
                  </h3>
                  <p className="text-black">
                    모든 헌금은 교회 운영, 선교사 후원, 사회봉사, 교회 시설 개선
                    등 하나님의 사역을 위해 사용됩니다.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-black mb-3">
                    문의사항
                  </h3>
                  <p className="text-black">
                    헌금 관련 문의사항이 있으시면 교회 사무실(02-1234-5678)로
                    연락해주세요.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
