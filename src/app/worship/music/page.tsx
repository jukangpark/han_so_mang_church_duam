import Banner from "@/components/Banner";
import {
  Play,
  Pause,
  Heart,
  Download,
  Music,
  Volume2,
  List,
  Search,
} from "lucide-react";

export default function MusicPage() {
  const worshipSongs = [
    {
      id: 1,
      title: "주님의 사랑",
      artist: "한소망교회 찬양팀",
      album: "2024년 찬양집",
      duration: "4:32",
      category: "찬양",
      isFavorite: true,
      lyrics:
        "주님의 사랑은 끝이 없고\n주님의 은혜는 넘치네\n우리를 구원하신 주님\n찬양하며 경배하네",
    },
    {
      id: 2,
      title: "하나님의 나라",
      artist: "한소망교회 찬양팀",
      album: "2024년 찬양집",
      duration: "3:45",
      category: "찬양",
      isFavorite: false,
      lyrics:
        "하나님의 나라는 가까이 왔네\n회개하고 복음을 믿으라\n하나님의 나라는 가까이 왔네",
    },
    {
      id: 3,
      title: "예수님의 이름으로",
      artist: "한소망교회 찬양팀",
      album: "2024년 찬양집",
      duration: "5:12",
      category: "찬양",
      isFavorite: true,
      lyrics:
        "예수님의 이름으로 기도할 때\n하나님이 응답하시네\n예수님의 이름으로 기도할 때",
    },
    {
      id: 4,
      title: "새벽 기도",
      artist: "한소망교회 찬양팀",
      album: "2024년 찬양집",
      duration: "4:18",
      category: "기도",
      isFavorite: false,
      lyrics: "새벽에 일어나 주님께 기도하네\n하루를 시작하며 주님께 기도하네",
    },
  ];

  const playlists = [
    {
      id: 1,
      name: "주일 예배 찬양",
      description: "주일 예배에서 부르는 찬양들",
      songCount: 12,
      thumbnail: "/api/placeholder/200/200",
    },
    {
      id: 2,
      name: "새벽 기도회 찬양",
      description: "새벽 기도회에서 부르는 찬양들",
      songCount: 8,
      thumbnail: "/api/placeholder/200/200",
    },
    {
      id: 3,
      name: "특별 예배 찬양",
      description: "특별 예배에서 부르는 찬양들",
      songCount: 15,
      thumbnail: "/api/placeholder/200/200",
    },
  ];

  const prayerTopics = [
    {
      title: "교회를 위한 기도",
      description: "교회의 성장과 발전을 위한 기도",
      prayers: [
        "교회의 성장과 발전을 위해",
        "목사님과 사역자들을 위해",
        "새로운 교인들을 위해",
        "교회의 화합과 사랑을 위해",
      ],
    },
    {
      title: "가정을 위한 기도",
      description: "가정의 평안과 행복을 위한 기도",
      prayers: [
        "가정의 평안과 행복을 위해",
        "부부의 사랑과 화합을 위해",
        "자녀들의 건강과 성장을 위해",
        "가족의 신앙 성장을 위해",
      ],
    },
    {
      title: "나라를 위한 기도",
      description: "나라의 평안과 번영을 위한 기도",
      prayers: [
        "나라의 평안과 번영을 위해",
        "정치 지도자들을 위해",
        "경제의 회복과 발전을 위해",
        "국민의 화합과 통일을 위해",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="찬양 & 기도 모음"
        subTitle="하나님을 찬양하고 기도하는 시간"
      />

      {/* 음악 플레이어 */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-50 p-6 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="bg-primary-600 w-12 h-12 rounded-full flex items-center justify-center">
                  <Play className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">주님의 사랑</h3>
                  <p className="text-sm text-gray-600">한소망교회 찬양팀</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="p-2 hover:bg-primary-100 rounded-full">
                  <Volume2 className="h-5 w-5 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-primary-100 rounded-full">
                  <List className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full"
                  style={{ width: "30%" }}
                ></div>
              </div>
              <div className="flex justify-between text-sm text-gray-500 mt-1">
                <span>1:20</span>
                <span>4:32</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 검색 및 필터 */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="찬양 제목, 가수, 가사로 검색..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>전체 카테고리</option>
                <option>찬양</option>
                <option>기도</option>
                <option>찬송가</option>
              </select>
              <select className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                <option>전체 앨범</option>
                <option>2024년 찬양집</option>
                <option>2023년 찬양집</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 찬양 목록 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">찬양 목록</h2>
            <div className="flex gap-2">
              <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors">
                전체 재생
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors">
                <Download className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      #
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      제목
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      아티스트
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      앨범
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      시간
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      액션
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {worshipSongs.map((song, index) => (
                    <tr key={song.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <button className="p-2 hover:bg-gray-100 rounded-full mr-3">
                            <Play className="h-4 w-4 text-gray-600" />
                          </button>
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {song.title}
                            </div>
                            <div className="text-sm text-gray-500">
                              {song.category}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {song.artist}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {song.album}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {song.duration}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-gray-400 hover:text-red-500">
                            <Heart
                              className={`h-4 w-4 ${
                                song.isFavorite
                                  ? "text-red-500 fill-current"
                                  : ""
                              }`}
                            />
                          </button>
                          <button className="text-gray-400 hover:text-primary-600">
                            <Download className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 플레이리스트 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">플레이리스트</h2>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              전체 보기 →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {playlists.map((playlist) => (
              <div
                key={playlist.id}
                className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="bg-gray-200 h-48 flex items-center justify-center">
                  <Music className="h-16 w-16 text-gray-400" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {playlist.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{playlist.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      {playlist.songCount}곡
                    </span>
                    <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-primary-700 transition-colors">
                      재생하기
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 기도 주제 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">기도 주제</h2>
            <p className="text-lg text-gray-600">함께 기도할 수 있는 주제들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {prayerTopics.map((topic, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {topic.title}
                </h3>
                <p className="text-gray-600 mb-4">{topic.description}</p>
                <ul className="space-y-2">
                  {topic.prayers.map((prayer, prayerIndex) => (
                    <li
                      key={prayerIndex}
                      className="flex items-start text-gray-600"
                    >
                      <span className="text-primary-600 mr-2">•</span>
                      <span>{prayer}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <button className="w-full bg-primary-600 text-white py-2 rounded-lg hover:bg-primary-700 transition-colors">
                    함께 기도하기
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 가사 보기 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">가사 보기</h2>
            <p className="text-lg text-gray-600">
              찬양 가사를 확인하고 함께 부르세요
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  주님의 사랑
                </h3>
                <p className="text-gray-600">한소망교회 찬양팀</p>
              </div>
              <div className="bg-white p-6 rounded-lg">
                <pre className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {worshipSongs[0].lyrics}
                </pre>
              </div>
              <div className="mt-6 flex justify-center">
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  가사 다운로드
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
