import Banner from "@/components/Banner";
import { Clock, Calendar, Users, BookOpen, Heart, Music } from "lucide-react";

export default function WorshipSchedulePage() {
  const worshipServices = [
    {
      name: "주일 예배",
      time: "오전 10:30",
      day: "매주 일요일",
      location: "본당",
      description: "주일 대예배로 모든 교인들이 함께 드리는 예배입니다.",
      icon: BookOpen,
      color: "bg-primary-100 text-primary-600",
      features: ["말씀", "찬양", "기도", "헌금", "성찬식 (매월 첫째 주)"],
    },
    {
      name: "수요 예배",
      time: "오후 7:30",
      day: "매주 수요일",
      location: "소예배실",
      description: "중간 주간 예배로 말씀과 기도에 집중하는 예배입니다.",
      icon: Heart,
      color: "bg-blue-100 text-blue-600",
      features: ["말씀", "찬양", "기도", "헌금"],
    },
    {
      name: "새벽 기도회",
      time: "오전 6:00",
      day: "매일",
      location: "소예배실",
      description: "하루를 시작하며 하나님께 기도하는 시간입니다.",
      icon: Clock,
      color: "bg-green-100 text-green-600",
      features: ["기도", "찬양", "말씀 묵상"],
    },
  ];

  const specialServices = [
    {
      name: "부활절 특별 예배",
      date: "2024년 3월 31일",
      time: "오전 10:30",
      description: "예수 그리스도의 부활을 기념하는 특별 예배",
    },
    {
      name: "추수감사절 예배",
      date: "2024년 11월 24일",
      time: "오전 10:30",
      description: "하나님의 은혜에 감사하는 특별 예배",
    },
    {
      name: "성탄절 예배",
      date: "2024년 12월 25일",
      time: "오전 10:30",
      description: "예수 그리스도의 탄생을 기념하는 특별 예배",
    },
  ];

  const monthlySchedule = [
    {
      week: "첫째 주",
      events: ["성찬식", "신입교인 환영식", "생일 축하"],
    },
    {
      week: "둘째 주",
      events: ["선교 헌금", "구역 모임", "청년부 모임"],
    },
    {
      week: "셋째 주",
      events: ["새가족 모임", "주일학교 발표회", "중고등부 모임"],
    },
    {
      week: "넷째 주",
      events: ["구역장 모임", "사역자 모임", "교회 정기회의"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="예배 시간표"
        subTitle="하나님을 예배하는 시간에 함께하세요"
      />

      {/* 정기 예배 시간표 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              정기 예배 시간표
            </h2>
            <p className="text-lg text-gray-600">
              매주 정기적으로 드리는 예배들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {worshipServices.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-12 h-12 rounded-full ${service.color} flex items-center justify-center mr-4`}
                    >
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {service.name}
                      </h3>
                      <p className="text-gray-600">{service.day}</p>
                    </div>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-lg font-semibold text-primary-600">
                        {service.time}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-gray-600">{service.location}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      예배 순서
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 특별 예배 일정 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              특별 예배 일정
            </h2>
            <p className="text-lg text-gray-600">2024년 특별 예배 일정</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {specialServices.map((service, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {service.name}
                      </h3>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-primary-600">
                        {service.date}
                      </p>
                      <p className="text-gray-600">{service.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 월별 일정 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">월별 일정</h2>
            <p className="text-lg text-gray-600">
              매월 정기적으로 진행되는 행사들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {monthlySchedule.map((week, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                  {week.week}
                </h3>
                <ul className="space-y-2">
                  {week.events.map((event, eventIndex) => (
                    <li
                      key={eventIndex}
                      className="flex items-center text-gray-600"
                    >
                      <span className="text-primary-600 mr-2">•</span>
                      <span>{event}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 예배 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">예배 안내</h2>
            <p className="text-lg text-gray-600">
              예배에 참석하시기 전에 알아두시면 좋은 정보들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-primary-800 mb-4">
                예배 참석 안내
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>예배 시작 10분 전까지 입장해 주세요</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>예배 중에는 휴대폰을 진동 모드로 설정해 주세요</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>예배 중에는 사진 촬영을 금지합니다</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>어린이들은 주일학교에 참석해 주세요</span>
                </li>
              </ul>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-primary-800 mb-4">
                교통 및 주차 안내
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>지하철 2호선 강남역 3번 출구 도보 5분</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>지하철 9호선 신논현역 1번 출구 도보 3분</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>교회 지하 주차장 이용 가능 (20대)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>
                    주차 공간이 부족할 수 있으니 대중교통 이용을 권장합니다
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 온라인 예배 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              온라인 예배
            </h2>
            <p className="text-lg text-gray-600">
              직접 참석하기 어려운 분들을 위한 온라인 예배
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    YouTube 생중계
                  </h3>
                  <p className="text-gray-600 mb-4">
                    매주 일요일 오전 10:30부터 주일 예배를 YouTube를 통해
                    생중계합니다.
                  </p>
                  <div className="space-y-2">
                    <p className="text-gray-600">• 실시간 댓글 참여 가능</p>
                    <p className="text-gray-600">• 예배 후 다시보기 제공</p>
                    <p className="text-gray-600">
                      • 모바일, 태블릿, PC 모두 지원
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    참여 방법
                  </h3>
                  <div className="space-y-3">
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-primary-800 mb-2">
                        1단계
                      </h4>
                      <p className="text-gray-600">
                        YouTube에서 '한소망교회' 검색
                      </p>
                    </div>
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-primary-800 mb-2">
                        2단계
                      </h4>
                      <p className="text-gray-600">
                        예배 시간에 맞춰 채널 접속
                      </p>
                    </div>
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-primary-800 mb-2">
                        3단계
                      </h4>
                      <p className="text-gray-600">실시간 예배 참여</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <button className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                  YouTube 채널 바로가기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
