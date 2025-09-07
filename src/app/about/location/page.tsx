import {
  MapPin,
  Phone,
  Clock,
  Car,
  Bus,
  Train,
  Wifi,
  Coffee,
  Users,
  BookOpen,
  Heart,
} from "lucide-react";

export default function LocationPage() {
  const facilities = [
    {
      name: "본당",
      description: "주일 예배와 특별 예배가 열리는 메인 예배실",
      icon: BookOpen,
      capacity: "200명",
      features: ["음향 시설", "빔 프로젝터", "에어컨", "난방 시설"],
    },
    {
      name: "소예배실",
      description: "수요 예배와 소그룹 모임이 열리는 공간",
      icon: Users,
      capacity: "50명",
      features: ["음향 시설", "TV", "에어컨", "난방 시설"],
    },
    {
      name: "주일학교실",
      description: "어린이들을 위한 주일학교 공간",
      icon: Heart,
      capacity: "30명",
      features: ["교구재", "TV", "에어컨", "안전 시설"],
    },
    {
      name: "사무실",
      description: "교회 행정 업무와 상담이 이루어지는 공간",
      icon: BookOpen,
      capacity: "상담 가능",
      features: ["컴퓨터", "인터넷", "에어컨", "조용한 환경"],
    },
  ];

  const transportation = [
    {
      type: "지하철",
      icon: Train,
      routes: [
        "2호선 강남역 3번 출구 도보 5분",
        "9호선 신논현역 1번 출구 도보 3분",
      ],
    },
    {
      type: "버스",
      icon: Bus,
      routes: [
        "146번: 강남역 하차",
        "241번: 신논현역 하차",
        "360번: 강남역 하차",
        "740번: 신논현역 하차",
      ],
    },
    {
      type: "자가용",
      icon: Car,
      routes: ["교회 지하 주차장 이용 가능", "주차 공간: 20대", "주차비: 무료"],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800  py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              예배당 위치 & 시설 안내
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              한소망교회로 오시는 길과 교회 시설을 안내해드립니다
            </p>
          </div>
        </div>
      </section>

      {/* 교회 주소 및 연락처 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                교회 정보
              </h2>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">주소</h3>
                      <p className="text-gray-600">
                        서울특별시 강남구 테헤란로 123
                        <br />
                        한소망교회 (우) 06292
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        연락처
                      </h3>
                      <p className="text-gray-600">
                        대표전화: 02-1234-5678
                        <br />
                        팩스: 02-1234-5679
                        <br />
                        이메일: info@hansomang.org
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        교회 운영 시간
                      </h3>
                      <p className="text-gray-600">
                        평일: 오전 9:00 ~ 오후 6:00
                        <br />
                        토요일: 오전 9:00 ~ 오후 2:00
                        <br />
                        일요일: 오전 8:00 ~ 오후 2:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                교회 위치
              </h2>
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <p className="text-gray-500">구글 맵 영역 (지도 연동 예정)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 교통편 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              교통편 안내
            </h2>
            <p className="text-lg text-gray-600">
              한소망교회로 오시는 다양한 방법
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {transportation.map((transport, index) => {
              const IconComponent = transport.icon;
              return (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <IconComponent className="h-8 w-8 text-primary-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900">
                      {transport.type}
                    </h3>
                  </div>
                  <ul className="space-y-2">
                    {transport.routes.map((route, routeIndex) => (
                      <li
                        key={routeIndex}
                        className="text-gray-600 flex items-start"
                      >
                        <span className="text-primary-600 mr-2">•</span>
                        <span>{route}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 교회 시설 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              교회 시설 안내
            </h2>
            <p className="text-lg text-gray-600">
              편리하고 쾌적한 예배 환경을 제공합니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => {
              const IconComponent = facility.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex items-center mb-4">
                    <IconComponent className="h-8 w-8 text-primary-600 mr-3" />
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {facility.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        수용 인원: {facility.capacity}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{facility.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      주요 시설
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {facility.features.map((feature, featureIndex) => (
                        <span
                          key={featureIndex}
                          className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm"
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

      {/* 편의 시설 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">편의 시설</h2>
            <p className="text-lg text-gray-600">
              교인들을 위한 다양한 편의 시설
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">주차장</h3>
              <p className="text-gray-600 text-sm">지하 주차장 20대 수용</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wifi className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">무료 WiFi</h3>
              <p className="text-gray-600 text-sm">전 교회 구역 무료 인터넷</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">휴게실</h3>
              <p className="text-gray-600 text-sm">예배 전후 휴식 공간</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">상담실</h3>
              <p className="text-gray-600 text-sm">목사님과의 개인 상담</p>
            </div>
          </div>
        </div>
      </section>

      {/* 주변 시설 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">주변 시설</h2>
            <p className="text-lg text-gray-600">교회 주변의 편의 시설들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                대중교통
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• 강남역 (2호선) - 도보 5분</li>
                <li>• 신논현역 (9호선) - 도보 3분</li>
                <li>• 버스 정류장 - 도보 1분</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                주차 시설
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• 교회 지하 주차장</li>
                <li>• 인근 공영 주차장</li>
                <li>• 유료 주차장 (24시간)</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                편의 시설
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• 편의점 (24시간)</li>
                <li>• 카페 및 식당</li>
                <li>• 은행 및 ATM</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 문의하기 */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">문의하기</h2>
            <p className="text-lg text-gray-600">
              교회 방문이나 시설 이용에 대해 문의가 있으시면 연락해 주세요
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center">
                  <Phone className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    전화 문의
                  </h3>
                  <p className="text-gray-600">02-1234-5678</p>
                  <p className="text-sm text-gray-500">평일 9:00-18:00</p>
                </div>
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    직접 방문
                  </h3>
                  <p className="text-gray-600">언제든 환영합니다</p>
                  <p className="text-sm text-gray-500">
                    예배 시간 외에도 방문 가능
                  </p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  교회 방문이나 시설 이용에 대해 궁금한 점이 있으시면 언제든
                  연락해 주세요. 친절하게 안내해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  문의하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
