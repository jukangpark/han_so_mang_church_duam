import Banner from "@/components/Banner";
import {
  Calendar,
  Camera,
  Users,
  Heart,
  Search,
  Filter,
  Eye,
  Download,
} from "lucide-react";

export default function GalleryPage() {
  const albums = [
    {
      id: 1,
      title: "2024년 새해 특별 예배",
      date: "2024-01-01",
      description: "새해를 맞아 드린 특별 예배의 소중한 순간들",
      photos: 45,
      thumbnail: "/api/placeholder/300/200",
      category: "예배",
    },
    {
      id: 2,
      title: "청년부 겨울 수련회",
      date: "2024-02-10",
      description: "강원도 평창에서 진행된 청년부 겨울 수련회",
      photos: 78,
      thumbnail: "/api/placeholder/300/200",
      category: "청년부",
    },
    {
      id: 3,
      title: "부활절 특별 예배",
      date: "2024-03-31",
      description: "예수 그리스도의 부활을 기념하는 특별 예배",
      photos: 52,
      thumbnail: "/api/placeholder/300/200",
      category: "예배",
    },
    {
      id: 4,
      title: "주일학교 여름 캠프",
      date: "2024-07-15",
      description: "경기도 가평에서 진행된 주일학교 여름 캠프",
      photos: 95,
      thumbnail: "/api/placeholder/300/200",
      category: "주일학교",
    },
    {
      id: 5,
      title: "성탄절 예배",
      date: "2024-12-25",
      description: "예수 그리스도의 탄생을 기념하는 성탄절 예배",
      photos: 63,
      thumbnail: "/api/placeholder/300/200",
      category: "예배",
    },
    {
      id: 6,
      title: "교회 봉사 활동",
      date: "2024-06-20",
      description: "지역사회 봉사 활동의 소중한 순간들",
      photos: 38,
      thumbnail: "/api/placeholder/300/200",
      category: "봉사",
    },
  ];

  const recentPhotos = [
    {
      id: 1,
      title: "새해 예배 모습",
      album: "2024년 새해 특별 예배",
      date: "2024-01-01",
      thumbnail: "/api/placeholder/200/150",
    },
    {
      id: 2,
      title: "청년부 수련회",
      album: "청년부 겨울 수련회",
      date: "2024-02-10",
      thumbnail: "/api/placeholder/200/150",
    },
    {
      id: 3,
      title: "부활절 예배",
      album: "부활절 특별 예배",
      date: "2024-03-31",
      thumbnail: "/api/placeholder/200/150",
    },
    {
      id: 4,
      title: "주일학교 캠프",
      album: "주일학교 여름 캠프",
      date: "2024-07-15",
      thumbnail: "/api/placeholder/200/150",
    },
    {
      id: 5,
      title: "성탄절 예배",
      album: "성탄절 예배",
      date: "2024-12-25",
      thumbnail: "/api/placeholder/200/150",
    },
    {
      id: 6,
      title: "봉사 활동",
      album: "교회 봉사 활동",
      date: "2024-06-20",
      thumbnail: "/api/placeholder/200/150",
    },
  ];

  const categories = [
    "전체",
    "예배",
    "청년부",
    "중고등부",
    "주일학교",
    "봉사",
    "친교",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="갤러리"
        subTitle="한소망교회의 소중한 순간들을 담은 사진들"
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
                  placeholder="앨범 제목으로 검색..."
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

      {/* 최근 사진 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">최근 사진</h2>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              전체 보기 →
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {recentPhotos.map((photo) => (
              <div key={photo.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3] bg-gray-200">
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                    <Camera className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <Eye className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
                <div className="mt-2">
                  <h3 className="text-sm font-medium text-gray-900 truncate">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-gray-500">{photo.album}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 앨범 목록 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">앨범 목록</h2>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              전체 보기 →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {albums.map((album) => (
              <div
                key={album.id}
                className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/3] bg-gray-200">
                  <div className="absolute inset-0 bg-gray-300 flex items-center justify-center">
                    <Camera className="h-12 w-12 text-gray-400" />
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <Eye className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute top-4 right-4 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {album.photos}장
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                      {album.category}
                    </span>
                    <span className="text-sm text-gray-500">{album.date}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {album.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {album.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Camera className="h-4 w-4 mr-1" />
                      <span>{album.photos}장</span>
                    </div>
                    <button className="text-primary-600 hover:text-primary-700 font-medium">
                      앨범 보기 →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 갤러리 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              갤러리 안내
            </h2>
            <p className="text-lg text-gray-600">갤러리 이용에 대한 안내</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg text-center shadow-md">
              <Camera className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                사진 업로드
              </h3>
              <p className="text-gray-600">
                교회 행사나 모임의 사진을 업로드하여 소중한 순간들을 공유할 수
                있습니다.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-md">
              <Download className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                사진 다운로드
              </h3>
              <p className="text-gray-600">
                마음에 드는 사진을 다운로드하여 개인적으로 보관하실 수 있습니다.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg text-center shadow-md">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                공유하기
              </h3>
              <p className="text-gray-600">
                가족이나 친구들과 사진을 공유하여 교회의 소식을 전할 수
                있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 사진 업로드 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              사진 업로드
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              교회 행사나 모임의 사진을 업로드하고 싶으시면 연락해 주세요
            </p>
            <div className="max-w-2xl mx-auto">
              <div className="bg-gray-50 p-8 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <Camera className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      사진 담당자
                    </h3>
                    <p className="text-gray-600">교회 사무실</p>
                    <p className="text-sm text-gray-500">02-1234-5678</p>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">
                      업로드 시간
                    </h3>
                    <p className="text-gray-600">평일 9:00-18:00</p>
                    <p className="text-sm text-gray-500">토요일 9:00-14:00</p>
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <p className="text-gray-600 mb-4">
                    사진 업로드나 갤러리 관련 문의사항이 있으시면 언제든 연락해
                    주세요.
                  </p>
                  <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    사진 업로드 문의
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
