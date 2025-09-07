import { Calendar, BookOpen, Heart, Users, Award, Globe } from "lucide-react";
import Banner from "@/components/Banner";

export default function PastorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="담임목사 소개"
        subTitle="하나님의 사랑으로 섬기는 목회자"
      />

      {/* 목사님 프로필 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500">담임목사 사진 영역</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                김한소망 담임목사
              </h2>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg">
                  "하나님의 사랑과 소망을 전하는 것이 저의 사명입니다."
                </p>
                <p>
                  한소망교회 담임목사로 섬기고 있는 김한소망 목사님은 하나님의
                  말씀을 바탕으로 한 올바른 신앙을 전하며, 성도들의 영적 성장과
                  교회 공동체의 발전을 위해 최선을 다하고 계십니다.
                </p>
                <p>
                  따뜻한 마음과 진실한 신앙으로 성도들을 사랑하고 섬기며, 어려운
                  시기에도 희망과 위로를 전하는 목회자입니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 학력 및 경력 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              학력 및 경력
            </h2>
            <p className="text-lg text-gray-600">
              하나님의 말씀을 배우고 전하는 여정
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="flex items-center mb-6">
                <BookOpen className="h-8 w-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">학력</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900">
                    신학대학원 졸업
                  </h4>
                  <p className="text-gray-600">○○신학대학원 (2000년)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">신학대학 졸업</h4>
                  <p className="text-gray-600">○○신학대학 (1998년)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">대학교 졸업</h4>
                  <p className="text-gray-600">○○대학교 (1996년)</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="flex items-center mb-6">
                <Award className="h-8 w-8 text-primary-600 mr-3" />
                <h3 className="text-2xl font-semibold text-gray-900">경력</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900">
                    한소망교회 담임목사
                  </h4>
                  <p className="text-gray-600">2020년 ~ 현재</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">○○교회 부목사</h4>
                  <p className="text-gray-600">2015년 ~ 2020년</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">○○교회 전도사</h4>
                  <p className="text-gray-600">2010년 ~ 2015년</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 목회 철학 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">목회 철학</h2>
            <p className="text-lg text-gray-600">
              하나님의 뜻을 따라 섬기는 목회
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Heart className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">사랑의 목회</h3>
              <p className="text-gray-600">
                하나님의 사랑으로 성도들을 사랑하고 섬기며, 따뜻한 공동체를
                만들어갑니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <BookOpen className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">말씀 중심 목회</h3>
              <p className="text-gray-600">
                성경 말씀을 바탕으로 한 올바른 신앙을 전하며, 말씀으로 양육하고
                훈련합니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-4">공동체 목회</h3>
              <p className="text-gray-600">
                함께 예배하고 성장하며, 서로를 격려하고 도우는 공동체를
                만듭니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 설교 메시지 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              주요 설교 메시지
            </h2>
            <p className="text-lg text-gray-600">하나님의 말씀을 전하는 설교</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                "하나님의 사랑"
              </h3>
              <p className="text-gray-600 mb-4">
                하나님의 무조건적인 사랑을 통해 우리가 어떻게 살아가야 하는지에
                대한 메시지입니다.
              </p>
              <div className="text-sm text-gray-500">요한일서 4:16</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                "소망의 삶"
              </h3>
              <p className="text-gray-600 mb-4">
                어려운 상황에서도 하나님을 신뢰하며 소망을 갖고 살아가는 삶에
                대한 메시지입니다.
              </p>
              <div className="text-sm text-gray-500">로마서 15:13</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                "공동체의 사랑"
              </h3>
              <p className="text-gray-600 mb-4">
                교회 공동체 안에서 서로를 사랑하고 섬기는 삶의 중요성에 대한
                메시지입니다.
              </p>
              <div className="text-sm text-gray-500">요한복음 13:34-35</div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                "믿음의 여정"
              </h3>
              <p className="text-gray-600 mb-4">
                하나님을 믿고 따르는 신앙의 여정에서 겪는 성장과 변화에 대한
                메시지입니다.
              </p>
              <div className="text-sm text-gray-500">히브리서 11:1</div>
            </div>
          </div>
        </div>
      </section>

      {/* 연락처 */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              목사님과의 만남
            </h2>
            <p className="text-lg text-gray-600">
              상담이나 기도 요청이 있으시면 언제든 연락해 주세요
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">
                    상담 시간
                  </h3>
                  <p className="text-gray-600">월요일 ~ 금요일</p>
                  <p className="text-gray-600">오전 9:00 ~ 오후 6:00</p>
                </div>
                <div className="text-center">
                  <Globe className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-900 mb-2">연락처</h3>
                  <p className="text-gray-600">02-1234-5678</p>
                  <p className="text-gray-600">pastor@hansomang.org</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-600 mb-4">
                  상담이나 기도 요청이 있으시면 언제든 연락해 주세요. 목사님이
                  직접 응답해드리겠습니다.
                </p>
                <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  상담 신청하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
