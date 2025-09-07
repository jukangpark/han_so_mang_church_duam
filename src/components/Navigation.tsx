"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "lucide-react";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navigationItems = [
    {
      name: "교회 소개",
      href: "/about",
      dropdown: [
        { name: "인사말/비전 & 사명", href: "/about/greeting" },
        { name: "담임목사 소개", href: "/about/pastor" },
        { name: "교회 역사 / 연혁", href: "/about/history" },
        { name: "예배당 위치 & 시설 안내", href: "/about/location" },
      ],
    },
    {
      name: "예배 & 말씀",
      href: "/worship",
      dropdown: [
        { name: "예배 시간표", href: "/worship/schedule" },
        { name: "설교 영상/설교 노트", href: "/worship/sermons" },
        { name: "찬양/기도 모음", href: "/worship/music" },
      ],
    },
    {
      name: "부서",
      href: "/ministry",
      dropdown: [
        { name: "청년부", href: "/ministry/youth" },
        { name: "중고등부", href: "/ministry/teen" },
        { name: "주일학교", href: "/ministry/sunday-school" },
        { name: "소그룹/구역 모임", href: "/ministry/small-groups" },
      ],
    },
    {
      name: "소식 & 일정",
      href: "/news",
      dropdown: [
        { name: "교회 소식/공지사항", href: "/news/announcements" },
        { name: "주보 다운로드", href: "/news/bulletin" },
        { name: "연간 행사 달력", href: "/news/calendar" },
        { name: "갤러리", href: "/news/gallery" },
      ],
    },
    {
      name: "온라인 헌금",
      href: "/donation",
      dropdown: [
        { name: "헌금 안내 (온라인 계좌)", href: "/donation/guide" },
        { name: "선교 후원 정보", href: "/donation/mission" },
      ],
    },
    {
      name: "안내",
      href: "/visitor",
      dropdown: [
        { name: "자주 묻는 질문(FAQ)", href: "/visitor/faq" },
        { name: "오시는 길", href: "/visitor/directions" },
        { name: "문의하기", href: "/visitor/contact" },
      ],
    },
  ];

  const toggleDropdown = (itemName: string) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="h-8 w-8 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">한</span>
              </div>
              <span className="text-xl font-bold text-black">
                <Image
                  src="/images/한소망교회로고-한글만.svg"
                  alt="한소망교회로고"
                  width={224}
                  height={64}
                />
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-8">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative group">
                <button
                  onClick={() => toggleDropdown(item.name)}
                  className="flex items-center text-black hover:text-primary-600 px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  {item.name}
                  <ChevronDown className="ml-1 h-4 w-4" />
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === item.name && (
                  <div className="absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-1">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="block px-4 py-2 text-sm text-black hover:bg-primary-50 hover:text-primary-600 transition-colors duration-200"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-black hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            {navigationItems.map((item) => (
              <div key={item.name}>
                <button
                  onClick={() => toggleDropdown(item.name)}
                  className="flex items-center justify-between w-full text-left px-3 py-2 text-base font-medium text-black hover:text-primary-600 hover:bg-gray-50 rounded-md"
                >
                  {item.name}
                  <ChevronDown className="h-4 w-4" />
                </button>
                {activeDropdown === item.name && (
                  <div className="pl-6 space-y-1">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-3 py-2 text-sm text-black hover:text-primary-600 hover:bg-gray-50 rounded-md"
                        onClick={() => {
                          setIsOpen(false);
                          setActiveDropdown(null);
                        }}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
