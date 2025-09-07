import {
  MapPin,
  Navigation,
  Car,
  Train,
  Bus,
  Clock,
  Phone,
  Mail,
} from "lucide-react";
import Banner from "@/components/Banner";

export default function DirectionsPage() {
  const transportationMethods = [
    {
      icon: Train,
      title: "지하철",
      routes: [
        {
          line: "2호선",
          station: "강남역",
          exit: "3번 출구",
          walkTime: "도보 5분",
          description:
            "강남역 3번 출구에서 직진하여 테헤란로를 따라 오시면 됩니다.",
        },
        {
          line: "9호선",
          station: "신논현역",
          exit: "1번 출구",
          walkTime: "도보 3분",
          description: "신논현역 1번 출구에서 바로 보이는 건물입니다.",
        },
      ],
    },
    {
      icon: Bus,
      title: "버스",
      routes: [
        {
          line: "간선버스",
          station: "146, 241, 360, 740번",
          exit: "한소망교회 정류장",
          walkTime: "도보 1분",
          description: "교회 앞 정류장에서 하차하시면 바로 보입니다.",
        },
        {
          line: "지선버스",
          station: "3412, 6411번",
          exit: "한소망교회 정류장",
          walkTime: "도보 1분",
          description: "교회 앞 정류장에서 하차하시면 바로 보입니다.",
        },
      ],
    },
    {
      icon: Car,
      title: "자가용",
      routes: [
        {
          line: "주차장",
          station: "교회 지하 주차장",
          exit: "무료 주차",
          walkTime: "엘리베이터 이용",
          description:
            "지하 1-3층 주차장을 이용하실 수 있습니다. 주차비는 무료입니다.",
        },
        {
          line: "공영주차장",
          station: "인근 공영주차장",
          exit: "유료 주차",
          walkTime: "도보 3분",
          description:
            "교회 주차장이 가득 찰 경우 인근 공영주차장을 이용해주세요.",
        },
      ],
    },
  ];

  const nearbyLandmarks = [
    {
      name: "강남역",
      distance: "도보 5분",
      description: "지하철 2호선 강남역",
    },
    {
      name: "신논현역",
      distance: "도보 3분",
      description: "지하철 9호선 신논현역",
    },
    {
      name: "코엑스",
      distance: "도보 10분",
      description: "한국무역전시관",
    },
    {
      name: "롯데월드타워",
      distance: "도보 15분",
      description: "롯데월드타워 & 롯데월드몰",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Banner
        mainTitle="오시는 길"
        subTitle="한소망교회로 오시는 길을 안내해드립니다"
      />

      {/* 교회 주소 및 연락처 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">교회 정보</h2>
              <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-black mb-2">주소</h3>
                      <p className="text-black">
                        서울특별시 강남구 테헤란로 123
                        <br />
                        한소망교회 (우) 06292
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-black mb-2">
                        전화번호
                      </h3>
                      <p className="text-black">02-1234-5678</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-black mb-2">이메일</h3>
                      <p className="text-black">info@hansomang.org</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-6 w-6 text-primary-600 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-black mb-2">
                        사무실 운영시간
                      </h3>
                      <p className="text-black">
                        월요일 ~ 금요일: 오전 9:00 ~ 오후 6:00
                        <br />
                        토요일: 오전 9:00 ~ 오후 1:00
                        <br />
                        일요일: 휴무
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-black mb-6">지도</h2>
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <Navigation className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-black">지도 영역</p>
                  <p className="text-sm text-gray-600 mt-2">
                    구글 맵 연동 예정
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 교통편 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">교통편 안내</h2>
            <p className="text-lg text-black">
              다양한 교통편으로 오실 수 있습니다
            </p>
          </div>
          <div className="space-y-8">
            {transportationMethods.map((method, methodIndex) => (
              <div
                key={methodIndex}
                className="bg-white rounded-lg shadow-md border border-gray-200"
              >
                <div className="bg-primary-50 p-6 rounded-t-lg">
                  <div className="flex items-center">
                    <method.icon className="h-8 w-8 text-primary-600 mr-3" />
                    <h3 className="text-xl font-semibold text-black">
                      {method.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {method.routes.map((route, routeIndex) => (
                      <div
                        key={routeIndex}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-center mb-3">
                          <div className="bg-primary-100 text-primary-600 px-3 py-1 rounded-full text-sm font-semibold mr-3">
                            {route.line}
                          </div>
                          <span className="text-black font-medium">
                            {route.station}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center text-black">
                            <span className="font-medium mr-2">출구:</span>
                            <span>{route.exit}</span>
                          </div>
                          <div className="flex items-center text-black">
                            <span className="font-medium mr-2">도보시간:</span>
                            <span className="text-primary-600 font-semibold">
                              {route.walkTime}
                            </span>
                          </div>
                          <p className="text-black text-sm mt-3">
                            {route.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 주변 랜드마크 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">
              주변 랜드마크
            </h2>
            <p className="text-lg text-black">
              참고하실 수 있는 주변 주요 시설들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {nearbyLandmarks.map((landmark, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200 text-center"
              >
                <MapPin className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                <h3 className="font-semibold text-black mb-2">
                  {landmark.name}
                </h3>
                <p className="text-primary-600 font-semibold mb-2">
                  {landmark.distance}
                </p>
                <p className="text-black text-sm">{landmark.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 주차 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">주차 안내</h2>
            <p className="text-lg text-black">편리한 주차를 위한 안내사항</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-black mb-4">
                교회 주차장
              </h3>
              <ul className="space-y-3 text-black">
                <li>• 지하 1-3층 주차장 운영</li>
                <li>• 주차비 무료</li>
                <li>• 주차 공간: 약 150대</li>
                <li>• 엘리베이터로 1층 연결</li>
                <li>• 장애인 전용 주차공간 완비</li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-black mb-4">
                주차 안내사항
              </h3>
              <ul className="space-y-3 text-black">
                <li>• 주일 오전 9:00-12:00 주차 혼잡</li>
                <li>• 대중교통 이용 권장</li>
                <li>• 주차장 만차 시 인근 공영주차장 이용</li>
                <li>• 주차장 이용 시 안전운전 부탁드립니다</li>
                <li>• 주차 관련 문의: 02-1234-5678</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
