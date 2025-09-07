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
  Home,
  User,
} from "lucide-react";

export default function SmallGroupsPage() {
  const groups = [
    {
      title: "1구역",
      leader: "김구역",
      members: 12,
      location: "강남구",
      time: "매주 토요일 오후 7:00",
      description: "강남구 지역 주민들을 위한 구역 모임",
      icon: Home,
    },
    {
      title: "2구역",
      leader: "이구역",
      members: 10,
      location: "서초구",
      time: "매주 일요일 오후 2:00",
      description: "서초구 지역 주민들을 위한 구역 모임",
      icon: Home,
    },
    {
      title: "3구역",
      leader: "박구역",
      members: 15,
      location: "송파구",
      time: "매주 금요일 오후 8:00",
      description: "송파구 지역 주민들을 위한 구역 모임",
      icon: Home,
    },
    {
      title: "4구역",
      leader: "최구역",
      members: 8,
      location: "관악구",
      time: "매주 수요일 오후 7:30",
      description: "관악구 지역 주민들을 위한 구역 모임",
      icon: Home,
    },
  ];

  const activities = [
    {
      title: "구역 모임",
      description: "매주 정기적인 구역 모임을 통해 말씀을 나누고 친교합니다.",
      icon: Users,
    },
    {
      title: "성경 공부",
      description: "구역별로 성경 공부를 통해 하나님의 말씀을 깊이 배웁니다.",
      icon: BookOpen,
    },
    {
      title: "기도 모임",
      description: "구역원들과 함께 기도하며 서로를 위해 중보기도합니다.",
      icon: Heart,
    },
    {
      title: "친교 활동",
      description:
        "다양한 친교 활동을 통해 구역원들과 더 깊은 관계를 맺습니다.",
      icon: Coffee,
    },
  ];

  const events = [
    {
      title: "구역장 모임",
      date: "매월 첫째 주 일요일",
      location: "교회 사무실",
      description: "구역장들이 모여 교회 사역을 논의하고 계획합니다.",
      participants: 8,
    },
    {
      title: "구역별 나들이",
      date: "2024년 5월 20일",
      location: "각 구역별",
      description: "구역별로 나들이를 통해 친교의 시간을 가집니다.",
      participants: 50,
    },
    {
      title: "구역별 봉사 활동",
      date: "2024년 6월 15일",
      location: "각 구역별",
      description: "구역별로 지역사회 봉사 활동을 진행합니다.",
      participants: 45,
    },
  ];

  const leaders = [
    {
      name: "김구역",
      position: "1구역 구역장",
      description: "1구역을 이끌어가는 구역장님입니다.",
      contact: "010-1111-1111",
    },
    {
      name: "이구역",
      position: "2구역 구역장",
      description: "2구역을 이끌어가는 구역장님입니다.",
      contact: "010-2222-2222",
    },
    {
      name: "박구역",
      position: "3구역 구역장",
      description: "3구역을 이끌어가는 구역장님입니다.",
      contact: "010-3333-3333",
    },
    {
      name: "최구역",
      position: "4구역 구역장",
      description: "4구역을 이끌어가는 구역장님입니다.",
      contact: "010-4444-4444",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Banner
        mainTitle="소그룹 & 구역 모임"
        subTitle="지역별로 구성된 따뜻한 소그룹 공동체"
      />

      {/* 소그룹 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                소그룹 & 구역 모임 소개
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  한소망교회 소그룹 & 구역 모임은 지역별로 구성된 작은 공동체로,
                  교인들이 함께 모여 말씀을 나누고 서로를 돌보며 성장하는 따뜻한
                  공동체입니다.
                </p>
                <p>
                  우리는 각 구역별로 정기적인 모임을 통해 하나님의 말씀을
                  나누고, 기도하며, 서로를 격려하고 돌보는 관계를 만들어가고
                  있습니다.
                </p>
                <p>
                  매주 정기적인 모임과 다양한 활동을 통해 영적 성장과 친교를
                  도모하며, 하나님의 나라를 확장하는 일에 동참하고 있습니다.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500">소그룹 활동 사진 영역</p>
            </div>
          </div>
        </div>
      </section>

      {/* 구역 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">구역 안내</h2>
            <p className="text-lg text-gray-600">지역별로 구성된 구역 모임들</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {groups.map((group, index) => {
              const IconComponent = group.icon;
              return (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <IconComponent className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {group.title}
                      </h3>
                      <p className="text-gray-600">{group.time}</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{group.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="h-4 w-4 mr-2" />
                      <span>구역장: {group.leader}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-2" />
                      <span>구역원: {group.members}명</span>
                    </div>
                  </div>
                  <p className="text-gray-600">{group.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 활동 프로그램 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              활동 프로그램
            </h2>
            <p className="text-lg text-gray-600">
              소그룹에서 진행하는 다양한 활동들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activities.map((activity, index) => {
              const IconComponent = activity.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg text-center shadow-md"
                >
                  <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {activity.title}
                  </h3>
                  <p className="text-gray-600">{activity.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 특별 행사 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">특별 행사</h2>
            <p className="text-lg text-gray-600">
              2024년 소그룹 특별 행사 일정
            </p>
          </div>
          <div className="space-y-8">
            {events.map((event, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg">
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

      {/* 구역장진 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">구역장진</h2>
            <p className="text-lg text-gray-600">
              각 구역을 이끌어가는 구역장들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map((leader, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg text-center shadow-md"
              >
                <div className="bg-gray-200 w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="h-12 w-12 text-gray-400" />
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
            <p className="text-lg text-gray-600">소그룹에 참여하는 방법</p>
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
                      <span>거주 지역에 맞는 구역 확인</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">2.</span>
                      <span>해당 구역장과 연락</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">3.</span>
                      <span>구역 모임 참석</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">4.</span>
                      <span>구역원으로 등록</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    연락처
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <User className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">
                          1구역 구역장
                        </p>
                        <p className="text-gray-600">김구역 (010-1111-1111)</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Coffee className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">
                          카카오톡 오픈채팅
                        </p>
                        <p className="text-gray-600">한소망교회 소그룹</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">모임 시간</p>
                        <p className="text-gray-600">구역별 상이</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  소그룹에 참여하고 싶으시거나 궁금한 점이 있으시면 언제든
                  연락해 주세요. 따뜻하게 환영해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  소그룹 참여 신청
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
