import { Play, Download, Calendar, User, BookOpen, Search } from "lucide-react";
import Banner from "@/components/Banner";

export default function SermonsPage() {
  const recentSermons = [
    {
      id: 1,
      title: "하나님의 사랑",
      preacher: "김한소망 담임목사",
      date: "2024-01-14",
      scripture: "요한일서 4:16",
      description:
        "하나님의 무조건적인 사랑을 통해 우리가 어떻게 살아가야 하는지에 대한 메시지입니다.",
      duration: "45분",
      views: 1250,
      thumbnail: "/api/placeholder/400/225",
    },
    {
      id: 2,
      title: "소망의 삶",
      preacher: "김한소망 담임목사",
      date: "2024-01-07",
      scripture: "로마서 15:13",
      description:
        "어려운 상황에서도 하나님을 신뢰하며 소망을 갖고 살아가는 삶에 대한 메시지입니다.",
      duration: "42분",
      views: 980,
      thumbnail: "/api/placeholder/400/225",
    },
    {
      id: 3,
      title: "공동체의 사랑",
      preacher: "김한소망 담임목사",
      date: "2023-12-31",
      scripture: "요한복음 13:34-35",
      description:
        "교회 공동체 안에서 서로를 사랑하고 섬기는 삶의 중요성에 대한 메시지입니다.",
      duration: "38분",
      views: 1150,
      thumbnail: "/api/placeholder/400/225",
    },
    {
      id: 4,
      title: "믿음의 여정",
      preacher: "김한소망 담임목사",
      date: "2023-12-24",
      scripture: "히브리서 11:1",
      description:
        "하나님을 믿고 따르는 신앙의 여정에서 겪는 성장과 변화에 대한 메시지입니다.",
      duration: "40분",
      views: 1350,
      thumbnail: "/api/placeholder/400/225",
    },
  ];

  const sermonSeries = [
    {
      title: "하나님의 사랑 시리즈",
      description: "하나님의 사랑에 대한 깊이 있는 말씀",
      sermonCount: 4,
      thumbnail: "/api/placeholder/300/200",
    },
    {
      title: "소망의 삶 시리즈",
      description: "어려운 상황에서도 소망을 갖는 삶",
      sermonCount: 3,
      thumbnail: "/api/placeholder/300/200",
    },
    {
      title: "공동체의 사랑 시리즈",
      description: "교회 공동체에서의 사랑과 섬김",
      sermonCount: 5,
      thumbnail: "/api/placeholder/300/200",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="설교 영상 & 설교 노트"
        subTitle="하나님의 말씀을 통해 영적 성장을 경험하세요"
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
                  placeholder="설교 제목, 성경 구절, 설교자로 검색..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>전체 설교자</option>
                <option>김한소망 담임목사</option>
                <option>부목사</option>
              </select>
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>전체 연도</option>
                <option>2024년</option>
                <option>2023년</option>
                <option>2022년</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 최신 설교 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">최신 설교</h2>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              전체 보기 →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {recentSermons.map((sermon) => (
              <div
                key={sermon.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="relative">
                  <div className="bg-gray-200 h-48 flex items-center justify-center">
                    <Play className="h-16 w-16 text-gray-400" />
                  </div>
                  <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {sermon.duration}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{sermon.date}</span>
                    <span className="mx-2">•</span>
                    <User className="h-4 w-4 mr-1" />
                    <span>{sermon.preacher}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {sermon.title}
                  </h3>
                  <p className="text-sm text-primary-600 mb-3">
                    {sermon.scripture}
                  </p>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {sermon.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Play className="h-4 w-4 mr-1" />
                      <span>{sermon.views.toLocaleString()}회 시청</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors">
                        시청하기
                      </button>
                      <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 설교 시리즈 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">설교 시리즈</h2>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              전체 보기 →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sermonSeries.map((series, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-gray-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {series.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{series.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {series.sermonCount}개 설교
                    </span>
                    <button className="text-primary-600 hover:text-primary-700 font-medium">
                      시리즈 보기 →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 설교 노트 다운로드 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              설교 노트 다운로드
            </h2>
            <p className="text-lg text-gray-600">
              설교 노트를 다운로드하여 말씀을 더 깊이 묵상하세요
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    최근 설교 노트
                  </h3>
                  {recentSermons.slice(0, 3).map((sermon) => (
                    <div
                      key={sermon.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {sermon.title}
                        </h4>
                        <p className="text-sm text-gray-500">{sermon.date}</p>
                      </div>
                      <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    설교 노트 안내
                  </h3>
                  <div className="space-y-3 text-gray-600">
                    <div className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>설교 노트는 PDF 형식으로 제공됩니다</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>설교 전 미리 다운로드하여 준비하세요</span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>
                        설교 노트에는 성경 구절과 핵심 내용이 포함됩니다
                      </span>
                    </div>
                    <div className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>개인 묵상과 기도에 활용하세요</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 설교 요청 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">설교 요청</h2>
            <p className="text-lg text-gray-600">
              특별한 주제나 성경 구절에 대한 설교를 요청하실 수 있습니다
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-lg">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    요청하실 주제나 성경 구절
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="예: 요한복음 3장 16절에 대한 설교를 요청합니다..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    연락처 (선택사항)
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="이메일 또는 전화번호"
                  />
                </div>
                <div className="text-center">
                  <button
                    type="submit"
                    className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
                  >
                    설교 요청하기
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
