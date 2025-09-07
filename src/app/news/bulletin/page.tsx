import Banner from "@/components/Banner";
import {
  Download,
  Calendar,
  FileText,
  Search,
  Filter,
  Eye,
  Clock,
} from "lucide-react";

export default function BulletinPage() {
  const bulletins = [
    {
      id: 1,
      title: "2024년 1월 3주차 주보",
      date: "2024-01-21",
      week: "3주차",
      month: "1월",
      year: "2024",
      description:
        "새해 특별 예배와 청년부 겨울 수련회 안내가 포함된 주보입니다.",
      downloads: 1250,
      size: "2.3MB",
      format: "PDF",
    },
    {
      id: 2,
      title: "2024년 1월 2주차 주보",
      date: "2024-01-14",
      week: "2주차",
      month: "1월",
      year: "2024",
      description: "새해 인사말과 교회 사역 계획이 포함된 주보입니다.",
      downloads: 980,
      size: "2.1MB",
      format: "PDF",
    },
    {
      id: 3,
      title: "2024년 1월 1주차 주보",
      date: "2024-01-07",
      week: "1주차",
      month: "1월",
      year: "2024",
      description: "새해 첫 주보로 교회의 비전과 사역 방향이 담겨있습니다.",
      downloads: 1350,
      size: "2.4MB",
      format: "PDF",
    },
    {
      id: 4,
      title: "2023년 12월 4주차 주보",
      date: "2023-12-31",
      week: "4주차",
      month: "12월",
      year: "2023",
      description:
        "성탄절 특별 예배와 연말 감사 예배 안내가 포함된 주보입니다.",
      downloads: 1100,
      size: "2.2MB",
      format: "PDF",
    },
    {
      id: 5,
      title: "2023년 12월 3주차 주보",
      date: "2023-12-24",
      week: "3주차",
      month: "12월",
      year: "2023",
      description: "성탄절 예배와 주일학교 발표회 안내가 포함된 주보입니다.",
      downloads: 950,
      size: "2.0MB",
      format: "PDF",
    },
  ];

  const years = ["2024", "2023", "2022"];
  const months = [
    "전체",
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Banner
        mainTitle="주보 다운로드"
        subTitle="매주 발행되는 주보를 다운로드하여 확인하세요"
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
                  placeholder="주보 제목으로 검색..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}년
                  </option>
                ))}
              </select>
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                {months.map((month) => (
                  <option key={month} value={month}>
                    {month}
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

      {/* 주보 목록 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {bulletins.map((bulletin) => (
              <div
                key={bulletin.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                          {bulletin.year}년 {bulletin.month}
                        </span>
                        <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                          {bulletin.week}
                        </span>
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                          {bulletin.format}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {bulletin.title}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {bulletin.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>{bulletin.date}</span>
                      </div>
                      <div className="flex items-center">
                        <FileText className="h-4 w-4 mr-1" />
                        <span>{bulletin.size}</span>
                      </div>
                      <div className="flex items-center">
                        <Download className="h-4 w-4 mr-1" />
                        <span>{bulletin.downloads}회 다운로드</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                        <Eye className="h-4 w-4 mr-1 inline" />
                        미리보기
                      </button>
                      <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors">
                        <Download className="h-4 w-4 mr-1 inline" />
                        다운로드
                      </button>
                    </div>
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

      {/* 주보 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">주보 안내</h2>
            <p className="text-lg text-gray-600">주보에 대한 자세한 안내</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <FileText className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                주보 구성
              </h3>
              <p className="text-gray-600">
                주보에는 예배 순서, 설교 제목, 교회 소식, 각 부서별 활동 안내가
                포함되어 있습니다.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <Download className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                다운로드
              </h3>
              <p className="text-gray-600">
                매주 일요일 오후에 새로운 주보가 업로드되며, PDF 형식으로
                다운로드할 수 있습니다.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                발행 일정
              </h3>
              <p className="text-gray-600">
                매주 일요일 예배 전에 주보가 배포되며, 온라인에서는 예배 후
                업로드됩니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 문의하기 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">문의하기</h2>
            <p className="text-lg text-gray-600 mb-8">
              주보 관련 문의사항이 있으시면 연락해 주세요
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <FileText className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      주보 담당자
                    </h3>
                    <p className="text-gray-600">교회 사무실</p>
                    <p className="text-sm text-gray-500">02-1234-5678</p>
                  </div>
                  <div className="text-center">
                    <Clock className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      문의 시간
                    </h3>
                    <p className="text-gray-600">평일 9:00-18:00</p>
                    <p className="text-sm text-gray-500">토요일 9:00-14:00</p>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-gray-600 mb-4">
                    주보 오류나 개선 사항이 있으시면 언제든 연락해 주세요.
                  </p>
                  <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    주보 문의하기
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
