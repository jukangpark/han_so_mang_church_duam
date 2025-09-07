import { Globe, Heart, Users, MapPin, Calendar, Mail } from "lucide-react";
import Banner from "@/components/Banner";

export default function MissionSupportPage() {
  const missionaries = [
    {
      name: "김선교사 부부",
      location: "동남아시아",
      country: "태국",
      period: "2018년 ~ 현재",
      description: "현지 교회 개척 및 신자 양육 사역",
      needs: ["생활비", "교회 개척비", "교재비"],
    },
    {
      name: "이선교사",
      location: "아프리카",
      country: "케냐",
      period: "2020년 ~ 현재",
      description: "의료 선교 및 교육 사역",
      needs: ["의료비", "교육비", "교통비"],
    },
    {
      name: "박선교사 부부",
      location: "중앙아시아",
      country: "우즈베키스탄",
      period: "2019년 ~ 현재",
      description: "한국어 교육 및 문화 교류 사역",
      needs: ["생활비", "교육비", "교재비"],
    },
  ];

  const supportMethods = [
    {
      icon: Heart,
      title: "정기 후원",
      description: "매월 정기적으로 후원하는 방법",
      amount: "월 50,000원 이상",
      benefits: ["선교사와의 정기 소통", "사역 보고서 수신", "기도 요청 공유"],
    },
    {
      icon: Globe,
      title: "일시 후원",
      description: "특별한 목적이나 필요에 따른 일시 후원",
      amount: "자유금액",
      benefits: ["특별 사역 지원", "긴급 필요 지원", "프로젝트 후원"],
    },
    {
      icon: Users,
      title: "팀 후원",
      description: "여러 명이 함께 후원하는 방법",
      amount: "팀당 월 100,000원 이상",
      benefits: ["팀 단위 소통", "공동 사역 참여", "특별 프로그램 참여"],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Banner
        mainTitle="선교 후원 정보"
        subTitle="전 세계로 나아가는 하나님의 사역을 함께하세요"
      />

      {/* 선교사 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">후원 선교사</h2>
            <p className="text-lg text-black">
              한소망교회가 후원하는 선교사님들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missionaries.map((missionary, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md border border-gray-200"
              >
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-10 w-10 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-black mb-2">
                    {missionary.name}
                  </h3>
                  <div className="flex items-center justify-center text-primary-600 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{missionary.country}</span>
                  </div>
                  <div className="flex items-center justify-center text-gray-600 mb-4">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span className="text-sm">{missionary.period}</span>
                  </div>
                </div>
                <p className="text-black mb-4 text-center">
                  {missionary.description}
                </p>
                <div className="border-t pt-4">
                  <h4 className="font-semibold text-black mb-2">
                    후원 필요 항목
                  </h4>
                  <ul className="space-y-1">
                    {missionary.needs.map((need, needIndex) => (
                      <li key={needIndex} className="text-black text-sm">
                        • {need}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 후원 방법 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">후원 방법</h2>
            <p className="text-lg text-black">
              다양한 방법으로 선교사님들을 후원하실 수 있습니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportMethods.map((method, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md text-center"
              >
                <method.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-black mb-3">
                  {method.title}
                </h3>
                <p className="text-black mb-4">{method.description}</p>
                <div className="bg-primary-50 p-3 rounded-lg mb-4">
                  <p className="text-primary-600 font-semibold">
                    {method.amount}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-black mb-2">혜택</h4>
                  <ul className="space-y-1">
                    {method.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="text-black text-sm">
                        • {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 후원 계좌 정보 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">
              후원 계좌 정보
            </h2>
            <p className="text-lg text-black">선교 후원을 위한 계좌 정보</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">
                    선교 후원 계좌
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <span className="font-semibold text-black">은행:</span>
                      <span className="text-black ml-2">국민은행</span>
                    </div>
                    <div>
                      <span className="font-semibold text-black">
                        계좌번호:
                      </span>
                      <span className="text-black ml-2">987-654-321098</span>
                    </div>
                    <div>
                      <span className="font-semibold text-black">예금주:</span>
                      <span className="text-black ml-2">한소망교회 선교부</span>
                    </div>
                    <div>
                      <span className="font-semibold text-black">메모:</span>
                      <span className="text-black ml-2">선교후원</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">
                    후원 안내
                  </h3>
                  <ul className="space-y-2 text-black">
                    <li>• 후원 시 '선교후원'이라고 메모해주세요</li>
                    <li>• 특정 선교사 후원 시 이름을 함께 기재해주세요</li>
                    <li>• 후원 영수증은 연말에 발급해드립니다</li>
                    <li>• 문의사항은 교회 사무실로 연락해주세요</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 연락처 */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">문의하기</h2>
            <p className="text-lg text-black">
              선교 후원 관련 문의사항이 있으시면 연락해주세요
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center">
                  <Mail className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-black mb-2">이메일</h3>
                  <p className="text-black">mission@hansomang.org</p>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-black mb-2">담당자</h3>
                  <p className="text-black">선교부 김선교</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-black mb-4">
                  선교 후원에 대한 자세한 정보나 특별한 후원 방법에 대해
                  문의하시면 친절하게 안내해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  문의하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
