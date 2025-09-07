import { Calendar, User, Tag, Search, Filter, Clock, Eye } from "lucide-react";
import Banner from "@/components/Banner";

export default function AnnouncementsPage() {
  const announcements = [
    {
      id: 1,
      title: "새해 특별 예배 안내",
      content:
        "새해를 맞아 특별 예배를 드립니다. 많은 참석 부탁드립니다. 새해 특별 예배는 1월 1일 오전 10시에 본당에서 진행됩니다. 특별한 말씀과 찬양으로 새해를 시작하겠습니다.",
      author: "김한소망 담임목사",
      date: "2024-01-15",
      category: "예배",
      views: 1250,
      isImportant: true,
    },
    {
      id: 2,
      title: "청년부 겨울 수련회",
      content:
        "청년부 겨울 수련회가 2월에 예정되어 있습니다. 2월 10일부터 12일까지 3일간 강원도 평창에서 진행됩니다. 많은 참여 부탁드립니다.",
      author: "김청년 청년부 부장",
      date: "2024-01-10",
      category: "청년부",
      views: 980,
      isImportant: false,
    },
    {
      id: 3,
      title: "선교 후원 안내",
      content:
        "해외 선교사님들을 위한 후원을 받고 있습니다. 여러분의 후원이 선교사님들의 사역에 큰 도움이 됩니다. 후원 계좌: 국민은행 123-456-789",
      author: "이선교 선교부",
      date: "2024-01-05",
      category: "선교",
      views: 750,
      isImportant: true,
    },
    {
      id: 4,
      title: "주일학교 여름 캠프",
      content:
        "주일학교 여름 캠프가 7월에 예정되어 있습니다. 어린이들이 즐겁게 참여할 수 있는 다양한 프로그램이 준비되어 있습니다.",
      author: "박주일 주일학교 교사",
      date: "2024-01-01",
      category: "주일학교",
      views: 650,
      isImportant: false,
    },
    {
      id: 5,
      title: "교회 정기회의 안내",
      content:
        "매월 넷째 주 일요일에 교회 정기회의가 있습니다. 교인 여러분의 많은 참석 부탁드립니다. 교회의 중요한 안건들을 함께 논의합니다.",
      author: "최사무 교회 사무실",
      date: "2023-12-28",
      category: "일반",
      views: 420,
      isImportant: false,
    },
  ];

  const categories = ["전체", "예배", "청년부", "선교", "주일학교", "일반"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="교회 소식 & 공지사항"
        subTitle="한소망교회의 최신 소식과 공지사항을 확인하세요"
      />

      {/* 검색 및 필터 */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="제목, 내용으로 검색..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 공지사항 목록 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        {announcement.isImportant && (
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                            중요
                          </span>
                        )}
                        <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                          {announcement.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {announcement.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-2 mb-4">
                        {announcement.content}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        <span>{announcement.author}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{announcement.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        <span>{announcement.views}</span>
                      </div>
                    </div>
                    <button className="text-primary-600 hover:text-primary-700 font-medium">
                      자세히 보기 →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 페이지네이션 */}
          <div className="mt-12 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                이전
              </button>
              <button className="px-3 py-2 text-sm font-medium text-white bg-primary-600 border border-primary-600 rounded-lg">
                1
              </button>
              <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                2
              </button>
              <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                3
              </button>
              <button className="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
                다음
              </button>
            </nav>
          </div>
        </div>
      </section>

      {/* 공지사항 작성 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              공지사항 작성
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              교회 관련 소식이나 공지사항을 작성하고 싶으시면 연락해 주세요
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-50 p-8 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <User className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      담당자 연락
                    </h3>
                    <p className="text-gray-600">교회 사무실</p>
                    <p className="text-sm text-gray-500">02-1234-5678</p>
                  </div>
                  <div className="text-center">
                    <Clock className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      작성 시간
                    </h3>
                    <p className="text-gray-600">평일 9:00-18:00</p>
                    <p className="text-sm text-gray-500">토요일 9:00-14:00</p>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-gray-600 mb-4">
                    공지사항 작성이나 수정이 필요하시면 언제든 연락해 주세요.
                  </p>
                  <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    공지사항 작성 문의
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
