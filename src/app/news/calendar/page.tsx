import Banner from "@/components/Banner";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function CalendarPage() {
  const events = [
    {
      id: 1,
      title: "새해 특별 예배",
      date: "2024-01-01",
      time: "오전 10:00",
      location: "본당",
      description: "새해를 맞아 특별 예배를 드립니다.",
      category: "예배",
      participants: 200,
    },
    {
      id: 2,
      title: "청년부 겨울 수련회",
      date: "2024-02-10",
      time: "오전 9:00",
      location: "강원도 평창",
      description: "청년부 겨울 수련회가 3일간 진행됩니다.",
      category: "청년부",
      participants: 25,
    },
    {
      id: 3,
      title: "부활절 특별 예배",
      date: "2024-03-31",
      time: "오전 10:30",
      location: "본당",
      description: "예수 그리스도의 부활을 기념하는 특별 예배",
      category: "예배",
      participants: 250,
    },
    {
      id: 4,
      title: "중고등부 봄 나들이",
      date: "2024-04-20",
      time: "오전 9:00",
      location: "한강공원",
      description: "중고등부 봄 나들이가 진행됩니다.",
      category: "중고등부",
      participants: 30,
    },
    {
      id: 5,
      title: "주일학교 여름 캠프",
      date: "2024-07-15",
      time: "오전 9:00",
      location: "경기도 가평",
      description: "주일학교 여름 캠프가 3일간 진행됩니다.",
      category: "주일학교",
      participants: 40,
    },
    {
      id: 6,
      title: "추수감사절 예배",
      date: "2024-11-24",
      time: "오전 10:30",
      location: "본당",
      description: "하나님의 은혜에 감사하는 특별 예배",
      category: "예배",
      participants: 200,
    },
    {
      id: 7,
      title: "성탄절 예배",
      date: "2024-12-25",
      time: "오전 10:30",
      location: "본당",
      description: "예수 그리스도의 탄생을 기념하는 특별 예배",
      category: "예배",
      participants: 300,
    },
  ];

  const months = [
    "1월",
    "2월",
    "3월",
    "4월",
    "5월",
    "6월",
    "7월",
    "8월",
    "9월",
    "10월",
    "11월",
    "12월",
  ];

  const categories = [
    "전체",
    "예배",
    "청년부",
    "중고등부",
    "주일학교",
    "선교",
    "일반",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="달력"
        subTitle="2024년 한소망교회의 주요 행사 일정을 확인하세요"
      />

      {/* 달력 네비게이션 */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <h2 className="text-2xl font-bold text-gray-900">2024년 1월</h2>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 달력 뷰 */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-7 gap-px bg-gray-200">
              {/* 요일 헤더 */}
              {["일", "월", "화", "수", "목", "금", "토"].map((day) => (
                <div
                  key={day}
                  className="bg-gray-50 p-4 text-center font-semibold text-gray-700"
                >
                  {day}
                </div>
              ))}

              {/* 달력 날짜 */}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
                const hasEvent = events.some(
                  (event) => new Date(event.date).getDate() === day
                );
                const isToday = day === 15; // 예시로 15일을 오늘로 설정

                return (
                  <div
                    key={day}
                    className={`bg-white p-2 min-h-[100px] border-b border-r border-gray-100 ${
                      isToday ? "bg-primary-50" : ""
                    }`}
                  >
                    <div
                      className={`text-sm font-medium mb-1 ${
                        isToday ? "text-primary-600" : "text-gray-900"
                      }`}
                    >
                      {day}
                    </div>
                    {hasEvent && (
                      <div className="space-y-1">
                        {events
                          .filter(
                            (event) => new Date(event.date).getDate() === day
                          )
                          .map((event) => (
                            <div
                              key={event.id}
                              className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded truncate"
                            >
                              {event.title}
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 행사 목록 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              2024년 주요 행사
            </h2>
            <p className="text-lg text-gray-600">한소망교회의 주요 행사 일정</p>
          </div>
          <div className="space-y-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                          {event.category}
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(event.date).toLocaleDateString("ko-KR", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 mb-4">{event.description}</p>
                      <div className="flex items-center gap-6 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          <span>참가 예정: {event.participants}명</span>
                        </div>
                      </div>
                    </div>
                    <div className="ml-6">
                      <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                        자세히 보기
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 월별 행사 요약 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              월별 행사 요약
            </h2>
            <p className="text-lg text-gray-600">각 월별 주요 행사 일정</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {months.map((month, index) => {
              const monthEvents = events.filter(
                (event) => new Date(event.date).getMonth() === index
              );

              return (
                <div key={month} className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {month}
                  </h3>
                  {monthEvents.length > 0 ? (
                    <div className="space-y-3">
                      {monthEvents.map((event) => (
                        <div key={event.id} className="bg-white p-3 rounded-lg">
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {event.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(event.date).getDate()}일 {event.time}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      예정된 행사가 없습니다.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 행사 등록 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">행사 등록</h2>
            <p className="text-lg text-gray-600 mb-8">
              새로운 행사를 등록하고 싶으시면 연락해 주세요
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <Calendar className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      행사 담당자
                    </h3>
                    <p className="text-gray-600">교회 사무실</p>
                    <p className="text-sm text-gray-500">02-1234-5678</p>
                  </div>
                  <div className="text-center">
                    <Clock className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      등록 시간
                    </h3>
                    <p className="text-gray-600">평일 9:00-18:00</p>
                    <p className="text-sm text-gray-500">토요일 9:00-14:00</p>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-gray-600 mb-4">
                    새로운 행사나 일정 변경이 있으시면 언제든 연락해 주세요.
                  </p>
                  <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    행사 등록 문의
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
