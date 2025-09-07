import Link from "next/link";
import { Calendar, Users, Heart, BookOpen, MapPin, Clock } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-50 from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            {/* <h1 className="text-4xl md:text-6xl font-bold mb-6">한소망교회</h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              하나님의 사랑과 소망을 전하는 교회
            </p> */}

            <div className="flex justify-center mb-12">
              <Image
                src="/images/한소망교회로고.svg"
                alt="한소망교회로고"
                width={224 * 2}
                height={64 * 2}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/about/greeting"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                교회 소개
              </Link>
              <Link
                href="/worship/schedule"
                className="bg-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:text-primary-600 transition-colors"
              >
                예배 시간표
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 예배 시간 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">예배 시간</h2>
            <p className="text-lg text-black">
              하나님을 예배하는 시간에 함께하세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">주일 예배</h3>
              <p className="text-black mb-2">매주 일요일</p>
              <p className="text-2xl font-bold text-primary-600">오전 10:30</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">수요 예배</h3>
              <p className="text-black mb-2">매주 수요일</p>
              <p className="text-2xl font-bold text-primary-600">오후 7:30</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Clock className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">새벽 기도회</h3>
              <p className="text-black mb-2">매일</p>
              <p className="text-2xl font-bold text-primary-600">오전 6:00</p>
            </div>
          </div>
        </div>
      </section>

      {/* 주요 사역 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">주요 사역</h2>
            <p className="text-lg text-black">
              다양한 연령대와 관심사를 가진 모든 분들을 위한 사역
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/ministry/youth" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
                <Users className="h-12 w-12 text-primary-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">청년부</h3>
                <p className="text-black">20-30대 청년들을 위한 사역</p>
              </div>
            </Link>
            <Link href="/ministry/teen" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
                <BookOpen className="h-12 w-12 text-primary-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">중고등부</h3>
                <p className="text-black">중고등학생들을 위한 사역</p>
              </div>
            </Link>
            <Link href="/ministry/sunday-school" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
                <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">주일학교</h3>
                <p className="text-black">어린이들을 위한 사역</p>
              </div>
            </Link>
            <Link href="/ministry/small-groups" className="group">
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
                <Calendar className="h-12 w-12 text-primary-600 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-semibold mb-2">소그룹</h3>
                <p className="text-gray-600">구역 모임과 소그룹</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 교회 소식 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">교회 소식</h2>
            <p className="text-lg text-black">
              한소망교회의 최신 소식과 공지사항
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-sm text-black mb-2">2024.01.15</div>
              <h3 className="text-xl font-semibold mb-3">
                새해 특별 예배 안내
              </h3>
              <p className="text-black mb-4">
                새해를 맞아 특별 예배를 드립니다. 많은 참석 부탁드립니다.
              </p>
              <Link
                href="/news/announcements"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                자세히 보기 →
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-sm text-black mb-2">2024.01.10</div>
              <h3 className="text-xl font-semibold mb-3">청년부 겨울 수련회</h3>
              <p className="text-black mb-4">
                청년부 겨울 수련회가 2월에 예정되어 있습니다.
              </p>
              <Link
                href="/news/announcements"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                자세히 보기 →
              </Link>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-sm text-black mb-2">2024.01.05</div>
              <h3 className="text-xl font-semibold mb-3">선교 후원 안내</h3>
              <p className="text-black mb-4">
                해외 선교사님들을 위한 후원을 받고 있습니다.
              </p>
              <Link
                href="/donation/mission"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                자세히 보기 →
              </Link>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link
              href="/news/announcements"
              className="bg-primary-600  px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              더 많은 소식 보기
            </Link>
          </div>
        </div>
      </section>

      {/* 오시는 길 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">오시는 길</h2>
            <p className="text-lg text-black">
              한소망교회로 오시는 길을 안내해드립니다
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <MapPin className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-4">주소</h3>
                <p className="text-black mb-6">
                  서울특별시 강남구 테헤란로 123
                  <br />
                  한소망교회
                </p>
                <h3 className="text-xl font-semibold mb-4">대중교통</h3>
                <ul className="text-black space-y-2">
                  <li>• 지하철 2호선 강남역 3번 출구 도보 5분</li>
                  <li>• 지하철 9호선 신논현역 1번 출구 도보 3분</li>
                  <li>• 버스: 146, 241, 360, 740번</li>
                </ul>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg flex items-center justify-center h-64">
              <p className="text-black">지도 영역 (구글 맵 연동 예정)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
