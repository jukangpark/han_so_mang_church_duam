import { Calendar, Users, Home, Heart, BookOpen, Globe } from "lucide-react";

export default function HistoryPage() {
  const historyEvents = [
    {
      year: "2020",
      title: "한소망교회 설립",
      description:
        "김한소망 담임목사님을 중심으로 한소망교회가 설립되었습니다.",
      icon: Home,
      color: "bg-primary-100 text-primary-600",
    },
    {
      year: "2021",
      title: "첫 주일 예배",
      description:
        "정식으로 주일 예배를 시작하며 교회 공동체가 형성되었습니다.",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600",
    },
    {
      year: "2022",
      title: "청년부 창립",
      description:
        "20-30대 청년들을 위한 청년부가 창립되어 활발한 사역을 시작했습니다.",
      icon: Users,
      color: "bg-green-100 text-green-600",
    },
    {
      year: "2023",
      title: "주일학교 확장",
      description:
        "어린이들을 위한 주일학교가 확장되어 더 많은 어린이들이 참여하게 되었습니다.",
      icon: Heart,
      color: "bg-pink-100 text-pink-600",
    },
    {
      year: "2024",
      title: "선교 사역 시작",
      description:
        "해외 선교 사역을 시작하여 하나님의 나라를 확장하는 일에 동참하고 있습니다.",
      icon: Globe,
      color: "bg-yellow-100 text-yellow-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800  py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">교회 역사</h1>
            <p className="text-xl md:text-2xl text-primary-100">
              하나님의 은혜로 걸어온 한소망교회의 발자취
            </p>
          </div>
        </div>
      </section>

      {/* 교회 개요 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              한소망교회 개요
            </h2>
            <p className="text-lg text-gray-600">
              하나님의 사랑과 소망을 전하는 교회
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  한소망교회는 2020년 김한소망 담임목사님을 중심으로 설립된
                  교회입니다. 하나님의 사랑과 소망을 전하는 것을 교회의 사명으로
                  삼고, 모든 연령대의 성도들이 함께 예배하고 성장할 수 있는
                  따뜻한 공동체를 만들어가고 있습니다.
                </p>
                <p>
                  설립 이후 지속적인 성장을 거듭하며, 현재는 청년부, 중고등부,
                  주일학교 등 다양한 사역을 통해 하나님의 나라를 확장하고
                  있습니다. 또한 해외 선교 사역에도 적극적으로 참여하여 복음을
                  전하는 일에 힘쓰고 있습니다.
                </p>
                <p>
                  앞으로도 하나님의 말씀을 바탕으로 한 올바른 신앙을 추구하며,
                  서로를 사랑하고 섬기는 공동체로 성장해 나가겠습니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 연혁 타임라인 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">교회 연혁</h2>
            <p className="text-lg text-gray-600">
              하나님의 은혜로 걸어온 발자취
            </p>
          </div>
          <div className="relative">
            {/* 타임라인 라인 */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>

            <div className="space-y-12">
              {historyEvents.map((event, index) => {
                const IconComponent = event.icon;
                const isEven = index % 2 === 0;

                return (
                  <div
                    key={event.year}
                    className={`relative flex items-center ${
                      isEven ? "flex-row" : "flex-row-reverse"
                    }`}
                  >
                    {/* 연도 표시 */}
                    <div
                      className={`w-1/2 ${
                        isEven ? "pr-8 text-right" : "pl-8 text-left"
                      }`}
                    >
                      <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="flex items-center mb-3">
                          <div
                            className={`w-12 h-12 rounded-full ${event.color} flex items-center justify-center mr-3`}
                          >
                            <IconComponent className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">
                              {event.year}
                            </h3>
                            <h4 className="text-lg font-medium text-primary-600">
                              {event.title}
                            </h4>
                          </div>
                        </div>
                        <p className="text-gray-600">{event.description}</p>
                      </div>
                    </div>

                    {/* 중앙 점 */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>

                    {/* 빈 공간 */}
                    <div className="w-1/2"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 교회 통계 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">교회 현황</h2>
            <p className="text-lg text-gray-600">
              하나님의 은혜로 성장하는 교회
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">150+</h3>
              <p className="text-gray-600">등록 교인</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <BookOpen className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">4</h3>
              <p className="text-gray-600">주요 사역부</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Calendar className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">3</h3>
              <p className="text-gray-600">정기 예배</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Globe className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">2</h3>
              <p className="text-gray-600">선교 지역</p>
            </div>
          </div>
        </div>
      </section>

      {/* 미래 비전 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">미래 비전</h2>
            <p className="text-lg text-gray-600">
              하나님의 뜻을 따라 나아가는 교회
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-primary-800 mb-4">
                단기 목표 (2025년)
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>교인 수 200명 달성</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>새로운 사역부 창설</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>지역사회 봉사 활동 확대</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>선교 사역 강화</span>
                </li>
              </ul>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-primary-800 mb-4">
                장기 목표 (2030년)
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>교인 수 500명 달성</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>새로운 교회 건물 건축</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>해외 선교사 파송</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>지역 대표 교회로 성장</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 교회 소개 영상 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              교회 소개 영상
            </h2>
            <p className="text-lg text-gray-600">한소망교회를 소개하는 영상</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
              <p className="text-gray-500">
                교회 소개 영상 영역 (YouTube 연동 예정)
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
