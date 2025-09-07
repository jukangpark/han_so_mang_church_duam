import Banner from "@/components/Banner";
import {
  Users,
  Calendar,
  Heart,
  BookOpen,
  Music,
  Coffee,
  MapPin,
  Clock,
  Award,
  Gamepad2,
} from "lucide-react";

export default function TeenPage() {
  const activities = [
    {
      title: "중고등부 예배",
      time: "매주 일요일 오전 10:30",
      location: "중고등부실",
      description: "중고등학생들을 위한 특별 예배",
      icon: BookOpen,
    },
    {
      title: "중고등부 모임",
      time: "매주 일요일 오후 2:00",
      location: "중고등부실",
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
      title: "중고등부 겨울 수련회",
      date: "2024년 2월 17일 - 19일",
      location: "경기도 가평",
      description: "3일간의 겨울 수련회로 말씀과 친교의 시간을 가집니다.",
      participants: 20,
    },
    {
      title: "중고등부 봄 나들이",
      date: "2024년 4월 20일",
      location: "한강공원",
      description: "봄의 따뜻한 햇살 아래 함께하는 나들이 시간입니다.",
      participants: 25,
    },
    {
      title: "중고등부 여름 캠프",
      date: "2024년 7월 25일 - 27일",
      location: "강원도 춘천",
      description: "여름 캠프를 통해 더 깊은 친교와 영적 성장을 경험합니다.",
      participants: 30,
    },
  ];

  const leaders = [
    {
      name: "김중고",
      position: "중고등부 부장",
      description: "중고등부를 이끌어가는 부장님입니다.",
      contact: "010-1111-2222",
    },
    {
      name: "이학생",
      position: "중고등부 부부장",
      description: "중고등부의 든든한 지원군 부부장님입니다.",
      contact: "010-2222-3333",
    },
    {
      name: "박청소년",
      position: "찬양팀장",
      description: "중고등부 찬양팀을 이끌어가는 팀장님입니다.",
      contact: "010-3333-4444",
    },
  ];

  const programs = [
    {
      title: "성경 공부",
      description: "매주 정기적인 성경 공부를 통해 하나님의 말씀을 배웁니다.",
      icon: BookOpen,
    },
    {
      title: "찬양 훈련",
      description: "찬양을 통해 하나님을 예배하는 방법을 배웁니다.",
      icon: Music,
    },
    {
      title: "친교 활동",
      description: "다양한 친교 활동을 통해 서로를 알아가고 우정을 쌓습니다.",
      icon: Users,
    },
    {
      title: "봉사 활동",
      description: "지역사회 봉사 활동을 통해 섬김의 마음을 배웁니다.",
      icon: Heart,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Banner
        mainTitle="중고등부"
        subTitle="중고등학생들이 함께하는 활기찬 공동체"
      />

      {/* 중고등부 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                중고등부 소개
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  한소망교회 중고등부는 중고등학생들이 함께 모여 하나님의 말씀을
                  배우고, 서로를 격려하며 성장하는 신나는 공동체입니다.
                </p>
                <p>
                  우리는 학교 생활의 다양한 도전과 고민을 함께 나누며, 하나님의
                  사랑과 소망을 바탕으로 한 올바른 가치관을 세워가고 있습니다.
                </p>
                <p>
                  매주 정기적인 모임과 다양한 활동을 통해 영적 성장과 친교를
                  도모하며, 하나님의 나라를 확장하는 일에 동참하고 있습니다.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500">중고등부 활동 사진 영역</p>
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
              중고등부의 정기적인 모임과 활동들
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
              2024년 중고등부 특별 행사 일정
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

      {/* 프로그램 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              중고등부 프로그램
            </h2>
            <p className="text-lg text-gray-600">
              중고등학생들을 위한 다양한 프로그램
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => {
              const IconComponent = program.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-lg text-center"
                >
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600">{program.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 리더십 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              중고등부 리더십
            </h2>
            <p className="text-lg text-gray-600">
              중고등부를 이끌어가는 리더들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg text-center shadow-md"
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">참여 안내</h2>
            <p className="text-lg text-gray-600">중고등부에 참여하는 방법</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    참여 방법
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">1.</span>
                      <span>매주 일요일 오전 10:30 중고등부 예배 참석</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">2.</span>
                      <span>오후 2:00 중고등부 모임 참석</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">3.</span>
                      <span>중고등부 리더와 상담 및 등록</span>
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
                        <p className="font-medium text-gray-900">
                          중고등부 부장
                        </p>
                        <p className="text-gray-600">김중고 (010-1111-2222)</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Coffee className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">
                          카카오톡 오픈채팅
                        </p>
                        <p className="text-gray-600">한소망교회 중고등부</p>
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
                  중고등부에 참여하고 싶으시거나 궁금한 점이 있으시면 언제든
                  연락해 주세요. 따뜻하게 환영해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  중고등부 참여 신청
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
