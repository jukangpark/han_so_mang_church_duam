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
  Baby,
  Smile,
} from "lucide-react";

export default function SundaySchoolPage() {
  const classes = [
    {
      title: "유치부 (3-5세)",
      time: "매주 일요일 오전 10:30",
      location: "유치부실",
      description: "3-5세 어린이들을 위한 주일학교",
      icon: Baby,
      teacher: "김유치",
      students: 15,
    },
    {
      title: "초등부 (6-12세)",
      time: "매주 일요일 오전 10:30",
      location: "초등부실",
      description: "6-12세 어린이들을 위한 주일학교",
      icon: Smile,
      teacher: "이초등",
      students: 25,
    },
    {
      title: "중고등부 (13-18세)",
      time: "매주 일요일 오전 10:30",
      location: "중고등부실",
      description: "13-18세 청소년들을 위한 주일학교",
      icon: Users,
      teacher: "박중고",
      students: 20,
    },
  ];

  const activities = [
    {
      title: "성경 공부",
      description: "매주 정기적인 성경 공부를 통해 하나님의 말씀을 배웁니다.",
      icon: BookOpen,
    },
    {
      title: "찬양 시간",
      description: "어린이들이 좋아하는 찬양을 통해 하나님을 예배합니다.",
      icon: Music,
    },
    {
      title: "놀이 활동",
      description: "다양한 놀이 활동을 통해 즐겁게 배우고 친해집니다.",
      icon: Gamepad2,
    },
    {
      title: "봉사 활동",
      description: "지역사회 봉사 활동을 통해 섬김의 마음을 배웁니다.",
      icon: Heart,
    },
  ];

  const events = [
    {
      title: "주일학교 여름 캠프",
      date: "2024년 7월 15일 - 17일",
      location: "경기도 가평",
      description: "3일간의 여름 캠프로 말씀과 친교의 시간을 가집니다.",
      participants: 40,
    },
    {
      title: "주일학교 가을 나들이",
      date: "2024년 10월 20일",
      location: "서울대공원",
      description: "가을의 아름다운 자연 속에서 함께하는 나들이 시간입니다.",
      participants: 50,
    },
    {
      title: "주일학교 성탄 발표회",
      date: "2024년 12월 22일",
      location: "본당",
      description: "성탄절을 맞아 주일학교 어린이들의 발표회가 열립니다.",
      participants: 60,
    },
  ];

  const teachers = [
    {
      name: "김유치",
      position: "유치부 교사",
      description: "유치부 어린이들을 사랑으로 가르치는 교사님입니다.",
      contact: "010-1111-1111",
    },
    {
      name: "이초등",
      position: "초등부 교사",
      description: "초등부 어린이들을 따뜻하게 가르치는 교사님입니다.",
      contact: "010-2222-2222",
    },
    {
      name: "박중고",
      position: "중고등부 교사",
      description: "중고등부 청소년들을 진심으로 가르치는 교사님입니다.",
      contact: "010-3333-3333",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="주일학교"
        subTitle="어린이들이 함께하는 즐거운 주일학교"
      />

      {/* 주일학교 소개 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                주일학교 소개
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  한소망교회 주일학교는 어린이들이 함께 모여 하나님의 말씀을
                  배우고, 서로를 사랑하며 성장하는 즐거운 공동체입니다.
                </p>
                <p>
                  우리는 어린이들이 하나님의 사랑과 소망을 바탕으로 올바른
                  가치관을 세워가도록 도와드리며, 다양한 활동을 통해 즐겁게
                  배우고 성장할 수 있도록 최선을 다하고 있습니다.
                </p>
                <p>
                  매주 정기적인 모임과 다양한 활동을 통해 영적 성장과 친교를
                  도모하며, 하나님의 나라를 확장하는 일에 동참하고 있습니다.
                </p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500">주일학교 활동 사진 영역</p>
            </div>
          </div>
        </div>
      </section>

      {/* 학급 안내 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">학급 안내</h2>
            <p className="text-lg text-gray-600">
              연령별로 구성된 주일학교 학급들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {classes.map((classItem, index) => {
              const IconComponent = classItem.icon;
              return (
                <div key={index} className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <IconComponent className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {classItem.title}
                      </h3>
                      <p className="text-gray-600">{classItem.time}</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{classItem.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-2" />
                      <span>교사: {classItem.teacher}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 mr-2" />
                      <span>학생 수: {classItem.students}명</span>
                    </div>
                  </div>
                  <p className="text-gray-600">{classItem.description}</p>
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
              주일학교에서 진행하는 다양한 활동들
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
              2024년 주일학교 특별 행사 일정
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

      {/* 교사진 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              주일학교 교사진
            </h2>
            <p className="text-lg text-gray-600">
              주일학교를 이끌어가는 교사들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teachers.map((teacher, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg text-center shadow-md"
              >
                <div className="bg-gray-200 w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {teacher.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {teacher.position}
                </p>
                <p className="text-gray-600 mb-4">{teacher.description}</p>
                <p className="text-sm text-gray-500">{teacher.contact}</p>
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
            <p className="text-lg text-gray-600">주일학교에 참여하는 방법</p>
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
                      <span>매주 일요일 오전 10:30 주일학교 참석</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">2.</span>
                      <span>연령에 맞는 학급에 참여</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">3.</span>
                      <span>주일학교 교사와 상담 및 등록</span>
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
                          주일학교 교사
                        </p>
                        <p className="text-gray-600">김유치 (010-1111-1111)</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Coffee className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">
                          카카오톡 오픈채팅
                        </p>
                        <p className="text-gray-600">한소망교회 주일학교</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-primary-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">모임 시간</p>
                        <p className="text-gray-600">매주 일요일 오전 10:30</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  주일학교에 참여하고 싶으시거나 궁금한 점이 있으시면 언제든
                  연락해 주세요. 따뜻하게 환영해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  주일학교 참여 신청
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
