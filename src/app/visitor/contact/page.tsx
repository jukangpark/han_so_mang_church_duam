import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import Banner from "@/components/Banner";

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Phone,
      title: "전화 문의",
      details: ["02-1234-5678", "평일 9:00-18:00", "토요일 9:00-13:00"],
      description: "교회 관련 문의사항을 전화로 상담받으실 수 있습니다.",
    },
    {
      icon: Mail,
      title: "이메일 문의",
      details: ["info@hansomang.org", "24시간 접수 가능", "1-2일 내 답변"],
      description: "이메일로 문의사항을 보내주시면 빠르게 답변해드립니다.",
    },
    {
      icon: MapPin,
      title: "방문 문의",
      details: ["서울 강남구 테헤란로 123", "평일 9:00-18:00", "사무실 1층"],
      description: "직접 방문하셔서 상담받으실 수 있습니다.",
    },
  ];

  const departments = [
    {
      name: "사무실",
      phone: "02-1234-5678",
      email: "office@hansomang.org",
      hours: "평일 9:00-18:00, 토요일 9:00-13:00",
      description: "일반적인 교회 관련 문의사항",
    },
    {
      name: "목회부",
      phone: "02-1234-5679",
      email: "pastor@hansomang.org",
      hours: "평일 9:00-17:00",
      description: "목회 상담 및 영적 지도 관련 문의",
    },
    {
      name: "선교부",
      phone: "02-1234-5680",
      email: "mission@hansomang.org",
      hours: "평일 9:00-17:00",
      description: "선교 후원 및 해외 선교 관련 문의",
    },
    {
      name: "교육부",
      phone: "02-1234-5681",
      email: "education@hansomang.org",
      hours: "평일 9:00-17:00",
      description: "주일학교, 청년부 등 교육 사역 관련 문의",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Banner
        mainTitle="문의하기"
        subTitle="궁금한 점이 있으시면 언제든 연락해주세요"
      />

      {/* 연락처 정보 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">연락처 정보</h2>
            <p className="text-lg text-black">
              다양한 방법으로 문의하실 수 있습니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md border border-gray-200 text-center"
              >
                <info.icon className="h-12 w-12 text-primary-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-black mb-4">
                  {info.title}
                </h3>
                <div className="space-y-2 mb-4">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-black font-medium">
                      {detail}
                    </p>
                  ))}
                </div>
                <p className="text-black text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 부서별 연락처 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">
              부서별 연락처
            </h2>
            <p className="text-lg text-black">
              문의사항에 따라 해당 부서로 연락해주세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md border border-gray-200"
              >
                <h3 className="text-xl font-semibold text-black mb-4">
                  {dept.name}
                </h3>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-primary-600 mr-2" />
                    <span className="text-black">{dept.phone}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-primary-600 mr-2" />
                    <span className="text-black">{dept.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-primary-600 mr-2" />
                    <span className="text-black">{dept.hours}</span>
                  </div>
                </div>
                <p className="text-black text-sm">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 온라인 문의 폼 */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">온라인 문의</h2>
            <p className="text-lg text-black">
              아래 폼을 작성해주시면 빠르게 답변해드립니다
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    이름 *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="이름을 입력해주세요"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-black mb-2"
                  >
                    연락처 *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="연락처를 입력해주세요"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-black mb-2"
                >
                  이메일 *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="이메일을 입력해주세요"
                />
              </div>
              <div>
                <label
                  htmlFor="department"
                  className="block text-sm font-medium text-black mb-2"
                >
                  문의 부서
                </label>
                <select
                  id="department"
                  name="department"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">문의 부서를 선택해주세요</option>
                  <option value="office">사무실</option>
                  <option value="pastor">목회부</option>
                  <option value="mission">선교부</option>
                  <option value="education">교육부</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-black mb-2"
                >
                  제목 *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="문의 제목을 입력해주세요"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-black mb-2"
                >
                  문의 내용 *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="문의 내용을 자세히 입력해주세요"
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center mx-auto"
                >
                  <Send className="h-5 w-5 mr-2" />
                  문의하기
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 운영시간 안내 */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-black mb-4">
              운영시간 안내
            </h2>
            <p className="text-lg text-black">교회 운영시간을 확인해주세요</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">
                    사무실 운영시간
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-black">월요일 ~ 금요일</span>
                      <span className="text-black font-semibold">
                        9:00 - 18:00
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black">토요일</span>
                      <span className="text-black font-semibold">
                        9:00 - 13:00
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black">일요일</span>
                      <span className="text-black font-semibold">휴무</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-black mb-4">
                    예배 시간
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-black">주일 예배</span>
                      <span className="text-black font-semibold">
                        일요일 10:30
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black">수요 예배</span>
                      <span className="text-black font-semibold">
                        수요일 19:30
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-black">새벽 기도회</span>
                      <span className="text-black font-semibold">
                        매일 06:00
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
