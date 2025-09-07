"use client";

import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { useState } from "react";
import Banner from "@/components/Banner";

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      title: "교회 방문 관련",
      questions: [
        {
          question: "처음 교회에 오시는 분들을 위한 안내가 있나요?",
          answer:
            "네, 처음 방문하시는 분들을 위해 교회 입구에 안내 데스크가 있습니다. 친절한 안내원이 교회 시설과 예배 순서를 안내해드립니다.",
        },
        {
          question: "주차 공간이 충분한가요?",
          answer:
            "교회 지하 주차장과 인근 공영주차장을 이용하실 수 있습니다. 주차비는 무료이며, 주차 공간이 부족할 경우 안내원이 대안을 제시해드립니다.",
        },
        {
          question: "어린이와 함께 방문해도 되나요?",
          answer:
            "물론입니다. 주일학교와 유치부가 있어 어린이들이 함께 예배할 수 있습니다. 필요시 육아실도 이용하실 수 있습니다.",
        },
      ],
    },
    {
      title: "예배 관련",
      questions: [
        {
          question: "예배 시간은 언제인가요?",
          answer:
            "주일 예배는 매주 일요일 오전 10:30에 진행됩니다. 수요 예배는 매주 수요일 오후 7:30, 새벽 기도회는 매일 오전 6:00에 있습니다.",
        },
        {
          question: "예배 복장에 특별한 규칙이 있나요?",
          answer:
            "특별한 복장 규칙은 없습니다. 편안하고 정중한 복장으로 오시면 됩니다. 하나님 앞에서의 마음가짐이 가장 중요합니다.",
        },
        {
          question: "성경이나 찬송가를 가져와야 하나요?",
          answer:
            "교회에서 성경과 찬송가를 제공해드립니다. 개인 성경을 가져오셔도 되며, 모바일 앱을 통해서도 성경과 찬송가를 보실 수 있습니다.",
        },
      ],
    },
    {
      title: "교회 생활 관련",
      questions: [
        {
          question: "새신자 교육 프로그램이 있나요?",
          answer:
            "네, 새신자 교육 프로그램을 운영하고 있습니다. 신앙의 기초를 배우고 교회 공동체에 적응할 수 있도록 도와드립니다.",
        },
        {
          question: "소그룹이나 구역 모임에 참여하고 싶어요",
          answer:
            "다양한 소그룹과 구역 모임이 있습니다. 연령대와 관심사에 맞는 모임을 찾아 참여하실 수 있으며, 담당자에게 문의하시면 안내해드립니다.",
        },
        {
          question: "봉사 활동에 참여하고 싶어요",
          answer:
            "교회 내 다양한 봉사 활동과 지역사회 봉사 프로그램이 있습니다. 관심 있는 분야의 봉사 활동에 참여하실 수 있습니다.",
        },
      ],
    },
    {
      title: "시설 및 편의사항",
      questions: [
        {
          question: "휠체어나 보조기구를 사용하는데 접근이 가능한가요?",
          answer:
            "네, 교회는 장애인 접근성을 고려하여 설계되었습니다. 휠체어 램프, 엘리베이터, 장애인 화장실 등이 완비되어 있습니다.",
        },
        {
          question: "교회 내에서 식사나 간식을 제공하나요?",
          answer:
            "주일 오후에 교제 시간을 통해 간단한 간식과 음료를 제공합니다. 특별 행사 시에는 식사도 제공됩니다.",
        },
        {
          question: "교회 내 Wi-Fi를 사용할 수 있나요?",
          answer:
            "네, 교회 내에서 무료 Wi-Fi를 사용하실 수 있습니다. 비밀번호는 안내 데스크에서 확인하실 수 있습니다.",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Banner
        mainTitle="자주 묻는 질문"
        subTitle="한소망교회에 대한 궁금한 점들을 해결해드립니다"
      />

      {/* FAQ 내용 */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <HelpCircle className="h-16 w-16 text-primary-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-black mb-4">FAQ</h2>
            <p className="text-lg text-black">
              자주 묻는 질문들을 카테고리별로 정리했습니다
            </p>
          </div>

          <div className="space-y-8">
            {faqCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-white rounded-lg shadow-md border border-gray-200"
              >
                <div className="bg-primary-50 p-6 rounded-t-lg">
                  <h3 className="text-xl font-semibold text-black">
                    {category.title}
                  </h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {category.questions.map((item, itemIndex) => {
                    const globalIndex = categoryIndex * 100 + itemIndex;
                    const isOpen = openItems.includes(globalIndex);

                    return (
                      <div key={itemIndex} className="p-6">
                        <button
                          onClick={() => toggleItem(globalIndex)}
                          className="w-full flex items-center justify-between text-left"
                        >
                          <span className="text-lg font-medium text-black pr-4">
                            {item.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-primary-600 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-primary-600 flex-shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="mt-4 pt-4 border-t border-gray-100">
                            <p className="text-black leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 추가 문의 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-black mb-4">
              더 궁금한 점이 있으신가요?
            </h2>
            <p className="text-lg text-black mb-8">
              위의 FAQ에서 답을 찾지 못하셨다면 언제든 문의해주세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/visitor/contact"
                className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                문의하기
              </a>
              <a
                href="/visitor/directions"
                className="border-2 border-primary-600 text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                오시는 길
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
