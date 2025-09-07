import { Heart, Target, Users, Globe } from "lucide-react";
import Banner from "@/components/Banner";

export default function GreetingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Banner
        mainTitle="인사말"
        subTitle="하나님의 사랑과 소망을 전하는 한소망교회에 오신 것을 환영합니다"
      />

      {/* 담임목사 인사말 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                담임목사 인사말
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  한소망교회에 오신 모든 분들을 진심으로 환영합니다. 저희 교회는
                  하나님의 사랑과 소망을 전하는 공동체로, 모든 연령대의 성도들이
                  함께 예배하고 성장할 수 있는 따뜻한 교회입니다.
                </p>
                <p>
                  우리는 성경 말씀을 바탕으로 한 올바른 신앙을 추구하며, 서로를
                  사랑하고 섬기는 공동체를 만들어가고 있습니다. 어려운 시기에도
                  하나님의 은혜와 사랑이 넘치는 교회가 되도록 최선을
                  다하겠습니다.
                </p>
                <p>
                  여러분의 신앙 여정에 함께하며, 하나님의 뜻을 찾아가는 아름다운
                  여행에 동참하시기를 바랍니다.
                </p>
              </div>
              <div className="mt-8">
                <p className="text-lg font-semibold text-gray-900">
                  담임목사 김한소망
                </p>
                <p className="text-gray-600">한소망교회 담임목사</p>
              </div>
            </div>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500">담임목사 사진 영역</p>
            </div>
          </div>
        </div>
      </section>

      {/* 교회 비전 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">교회 비전</h2>
            <p className="text-lg text-gray-600">
              하나님의 뜻을 따라 세워가는 교회
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">사랑하는 교회</h3>
              <p className="text-gray-600">
                하나님의 사랑으로 서로를 사랑하고 섬기는 공동체
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">목표하는 교회</h3>
              <p className="text-gray-600">
                하나님의 뜻을 따라 성장하고 발전하는 교회
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">함께하는 교회</h3>
              <p className="text-gray-600">
                모든 연령대가 함께 예배하고 성장하는 교회
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3">
                세상으로 나아가는 교회
              </h3>
              <p className="text-gray-600">복음을 전하고 선교에 힘쓰는 교회</p>
            </div>
          </div>
        </div>
      </section>

      {/* 교회 사명 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">교회 사명</h2>
            <p className="text-lg text-gray-600">
              하나님께서 우리에게 주신 소중한 사명
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="prose prose-lg text-gray-600 space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    1. 예배하는 교회
                  </h3>
                  <p>
                    하나님을 진정으로 예배하며, 말씀과 기도로 하나님과의 관계를
                    깊이 나누는 교회가 되겠습니다.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    2. 말씀하는 교회
                  </h3>
                  <p>
                    성경 말씀을 바탕으로 한 올바른 신앙을 전하며, 말씀으로
                    양육하고 훈련하는 교회가 되겠습니다.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    3. 사랑하는 교회
                  </h3>
                  <p>
                    서로를 사랑하고 섬기며, 어려운 이웃을 돌보는 따뜻한 공동체가
                    되겠습니다.
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                    4. 전도하는 교회
                  </h3>
                  <p>
                    복음을 전하고 선교에 힘쓰며, 하나님의 나라를 확장하는 교회가
                    되겠습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 핵심 가치 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">핵심 가치</h2>
            <p className="text-lg text-gray-600">
              한소망교회가 추구하는 가치들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-primary-800 mb-3">
                말씀 중심
              </h3>
              <p className="text-gray-600">
                성경 말씀을 바탕으로 한 올바른 신앙과 삶의 기준을 제시합니다.
              </p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-primary-800 mb-3">
                사랑 실천
              </h3>
              <p className="text-gray-600">
                하나님의 사랑을 실천하며 서로를 섬기고 돌봅니다.
              </p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-primary-800 mb-3">
                공동체
              </h3>
              <p className="text-gray-600">
                함께 예배하고 성장하며 서로를 격려하는 공동체를 만듭니다.
              </p>
            </div>
            <div className="bg-primary-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-primary-800 mb-3">
                선교
              </h3>
              <p className="text-gray-600">
                복음을 전하고 하나님의 나라를 확장하는 일에 힘씁니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
