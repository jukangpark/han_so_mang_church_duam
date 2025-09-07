import {
  Users,
  Calendar,
  Heart,
  BookOpen,
  Music,
  Coffee,
  MapPin,
  Clock,
} from "lucide-react";
import Banner from "@/components/Banner";

export default function YouthPage() {
  const activities = [
    {
      title: "주일 예배",
      time: "매주 일요일 오전 10:30",
      location: "본당",
      description: "청년부가 함께하는 주일 예배",
      icon: BookOpen,
    },
    {
      title: "청년부 모임",
      time: "매주 일요일 오후 2:00",
      location: "청년부실",
      description: "말씀 나눔과 친교 시간",
      icon: Users,
    },
    {
      title: "새벽 기도회",
      time: "매일 오전 6:00",
      location: "소예배실",
      description: "하루를 시작하는 기도 시간",
      icon: Heart,
    },
    {
      title: "찬양 팀",
      time: "매주 토요일 오후 7:00",
      location: "찬양실",
      description: "찬양 팀 연습 및 훈련",
      icon: Music,
    },
  ];

  const events = [
    {
      title: "청년부 겨울 수련회",
      date: "2024년 2월 10일 - 12일",
      location: "강원도 평창",
      description: "3일간의 겨울 수련회로 말씀과 친교의 시간을 가집니다.",
      participants: 25,
    },
    {
      title: "청년부 봄 나들이",
      date: "2024년 4월 15일",
      location: "남산공원",
      description: "봄의 따뜻한 햇살 아래 함께하는 나들이 시간입니다.",
      participants: 30,
    },
    {
      title: "청년부 여름 캠프",
      date: "2024년 7월 20일 - 22일",
      location: "경기도 가평",
      description: "여름 캠프를 통해 더 깊은 친교와 영적 성장을 경험합니다.",
      participants: 35,
    },
  ];

  const leaders = [
    {
      name: "김청년",
      position: "청년부 부장",
      description: "청년부를 이끌어가는 부장님입니다.",
      contact: "010-1234-5678",
    },
    {
      name: "이소망",
      position: "청년부 부부장",
      description: "청년부의 든든한 지원군 부부장님입니다.",
      contact: "010-2345-6789",
    },
    {
      name: "박하나",
      position: "찬양팀장",
      description: "청년부 찬양팀을 이끌어가는 팀장님입니다.",
      contact: "010-3456-7890",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="청년부"
        subTitle="20-30대 청년들이 함께하는 활기찬 공동체"
      />

      {/* 청년부 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                청년부 소개
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  한소망교회 청년부는 20-30대 청년들이 함께 모여 하나님의 말씀을
                  나누고, 서로를 격려하며 성장하는 활기찬 공동체입니다.
                </p>
                <p>
                  우리는 현대 사회의 다양한 도전과 고민을 함께 나누며, 하나님의
                  사랑과 소망을 바탕으로 한 올바른 가치관을 세워가고 있습니다.
                </p>
                <p>
                  매주 정기적인 모임과 다양한 활동을 통해 영적 성장과 친교를
                  도모하며, 하나님의 나라를 확장하는 일에 동참하고 있습니다.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500">청년부 활동 사진 영역</p>
            </div>
          </div>
        </div>
      </section>

      {/* 정기 활동 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">정기 활동</h2>
            <p className="text-lg text-gray-600">
              청년부의 정기적인 모임과 활동들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activities.map((activity, index) => {
              const IconComponent = activity.icon;
              return (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <IconComponent className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {activity.title}
                      </h3>
                      <p className="text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{activity.location}</span>
                    </div>
                  </div>
                  <p className="text-gray-600">{activity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 특별 행사 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">특별 행사</h2>
            <p className="text-lg text-gray-600">
              2024년 청년부 특별 행사 일정
            </p>
          </div>
          <div className="space-y-8">
            {events.map((event, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                      {event.title}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="h-5 w-5 mr-2" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <MapPin className="h-5 w-5 mr-2" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="h-5 w-5 mr-2" />
                        <span>참가 예정: {event.participants}명</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                      참가 신청하기
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 리더십 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              청년부 리더십
            </h2>
            <p className="text-lg text-gray-600">청년부를 이끌어가는 리더들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg text-center"
              >
                <div className="bg-gray-200 w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {leader.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {leader.position}
                </p>
                <p className="text-gray-600 mb-4">{leader.description}</p>
                <p className="text-sm text-gray-500">{leader.contact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 참여 안내 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">참여 안내</h2>
            <p className="text-lg text-gray-600">청년부에 참여하는 방법</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    참여 방법
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">1.</span>
                      <span>매주 일요일 오전 10:30 주일 예배 참석</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">2.</span>
                      <span>오후 2:00 청년부 모임 참석</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">3.</span>
                      <span>청년부 리더와 상담 및 등록</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">4.</span>
                      <span>다양한 활동에 참여</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    연락처
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">청년부 부장</p>
                        <p className="text-gray-600">김청년 (010-1234-5678)</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Coffee className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">
                          카카오톡 오픈채팅
                        </p>
                        <p className="text-gray-600">한소망교회 청년부</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">모임 시간</p>
                        <p className="text-gray-600">매주 일요일 오후 2:00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  청년부에 참여하고 싶으시거나 궁금한 점이 있으시면 언제든
                  연락해 주세요. 따뜻하게 환영해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  청년부 참여 신청
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
