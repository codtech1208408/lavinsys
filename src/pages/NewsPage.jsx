import React, { useState } from 'react';
import {
  Newspaper,
  Megaphone,
  Calendar,
  Trophy,
  PlaySquare,
  Clock,
  ArrowRight,
  X,
} from 'lucide-react';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

const NEWS_CATEGORIES = [
  { id: 'All', label: 'All News', Icon: Newspaper },
  { id: 'Company Update', label: 'Company Updates', Icon: Megaphone },
  { id: 'Event', label: 'Events', Icon: Calendar },
  { id: 'Achievement', label: 'Achievements', Icon: Trophy },
  { id: 'Press & Media', label: 'Press & Media', Icon: PlaySquare },
];

const NEWS_ARTICLES = [
  {
    id: 'award-2026',
    category: 'Achievement',
    badgeClass: 'bg-violet-600 text-white',
    title: 'LAVINSYS Wins “Best Workforce Development Partner 2026”',
    summary:
      'We are proud to be recognized for our impact in skill development and talent empowerment.',
    fullText:
      'LAVINSYS INDIA PRIVATE LIMITED has been honored with the Best Workforce Development Partner 2026 award for delivering industry-aligned training, placement support, and community skilling initiatives across India.',
    date: 'Dec 22, 2026',
    readTime: '4 min read',
    image: '/images/news-award.jpg?v=2',
  },
  {
    id: 'training-program',
    category: 'Event',
    badgeClass: 'bg-[#0099E6] text-white',
    title: 'LAVINSYS Conducts Industry-Ready Training Program',
    summary:
      'A hands-on training initiative to equip learners with real-world skills and placement opportunities.',
    fullText:
      'Our latest Industry-Ready Training Program brought together experienced practitioners and aspiring professionals for intensive hands-on workshops, live project reviews, and direct placement readiness mentoring.',
    date: 'Dec 18, 2026',
    readTime: '5 min read',
    image: '/images/news-training.jpg?v=2',
  },
  {
    id: 'strategic-partnership',
    category: 'Company Update',
    badgeClass: 'bg-emerald-600 text-white',
    title: 'New Strategic Partnership for Talent Placement',
    summary:
      'LAVINSYS partners with leading organizations to create more job and internship opportunities.',
    fullText:
      'Through new strategic industry collaborations across IT, healthcare, and corporate operations, LAVINSYS is expanding direct hiring pipelines and verified internship tracks for graduates and skilled professionals.',
    date: 'Dec 15, 2026',
    readTime: '3 min read',
    image: '/images/news-partnership.jpg?v=2',
  },
  {
    id: 'internship-expansion',
    category: 'Press & Media',
    badgeClass: 'bg-amber-500 text-white',
    title: 'LAVINSYS Expands Internship Program Across India',
    summary:
      'Our internship program is now available in multiple cities, offering real industry exposure to students.',
    fullText:
      'With expanding hubs across multiple Indian cities and remote hybrid tracks, LAVINSYS now offers structured real-time project internships complete with offer letters, mentorship, and verified completion certificates.',
    date: 'Dec 12, 2026',
    readTime: '4 min read',
    image: '/images/news-internship.jpg?v=2',
  },
  {
    id: 'csr-ddugky-milestone',
    category: 'Achievement',
    badgeClass: 'bg-violet-600 text-white',
    title: 'LAVINSYS Reaches 5,000+ Rural Youth Under DDUGKY Skilling',
    summary:
      'Milestone achieved in empowering rural youth with vocational training and sustainable livelihood placements.',
    fullText:
      'Under our CSR and DDUGKY initiatives, LAVINSYS has successfully trained and placed over 5,000 rural youth across multiple districts with industry-certified skill programs.',
    date: 'Dec 08, 2026',
    readTime: '4 min read',
    image: '/images/csr-ddugky.jpg',
  },
  {
    id: 'healthcare-drive',
    category: 'Event',
    badgeClass: 'bg-[#0099E6] text-white',
    title: 'Mega Healthcare Workforce Recruitment Drive Conducted',
    summary:
      'Over 200 nurses, lab technicians and healthcare administrators connected with leading hospitals.',
    fullText:
      'LAVINSYS organized a multi-specialty healthcare recruitment drive connecting qualified medical, nursing, and allied healthcare professionals with top hospital networks.',
    date: 'Dec 04, 2026',
    readTime: '3 min read',
    image: '/images/healthcare.jpg',
  },
];

export function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAllNews, setShowAllNews] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredArticles =
    activeCategory === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === activeCategory);

  const visibleArticles =
    activeCategory === 'All' && !showAllNews
      ? filteredArticles.slice(0, 4)
      : filteredArticles;

  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 21.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[56%] lg:w-[50%] pointer-events-none">
          <img
            src="/images/news-hero.jpg"
            alt="LAVINSYS News & Updates"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 15%, rgba(0,0,0,0.6) 40%, black 70%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.12) 15%, rgba(0,0,0,0.6) 40%, black 70%)',
            }}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#03152E] via-[#03152E]/40 via-26% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#03152E]/50 via-transparent to-[#03152E]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 pt-3.5 pb-2 sm:pt-7 sm:pb-6 lg:py-16">
          <div className="max-w-[58%] sm:max-w-lg lg:max-w-xl">
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight animate-hero-enter">
              Our <span className="text-[#00D2FF]">News</span>
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              Latest updates, announcements and happenings from LAVINSYS.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-6 sm:py-7 space-y-4 sm:space-y-6">
          {/* 5 Category Filter Tabs */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-3">
            {NEWS_CATEGORIES.map(({ id, label, Icon }) => {
              const isActive = activeCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveCategory(id)}
                  className={`rounded-xl sm:rounded-2xl py-2 px-1 sm:py-3 sm:px-3 flex flex-col items-center justify-center text-center border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#06244D] border-[#06244D] text-white shadow-md'
                      : 'bg-lavinsys-card border-[#D8EBFF] text-[#062246] hover:border-[#00A8E8]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 sm:w-6 sm:h-6 mb-1 ${
                      isActive ? 'text-[#00D2FF]' : 'text-[#0D62C9]'
                    }`}
                  />
                  <span className="text-[7.5px] sm:text-xs font-bold leading-tight">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Latest News List */}
          <section>
            <div className="mb-3 sm:mb-5">
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                Latest <span className="text-[#0088CC]">News</span>
              </h2>
              <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
            </div>

            <div className="space-y-2.5 sm:space-y-4">
              {visibleArticles.map((article, idx) => (
                <Reveal key={article.id} delay={idx * 55}>
                  <div
                    onClick={() => setSelectedArticle(article)}
                    className="group bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl p-2 sm:p-3.5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-between gap-2.5 sm:gap-5 cursor-pointer"
                  >
                    {/* Left Thumbnail */}
                    <div className="w-24 sm:w-48 lg:w-56 aspect-[268/148] rounded-lg sm:rounded-xl overflow-hidden shrink-0 shadow-xs bg-[#041B3B]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Middle Content */}
                    <div className="flex-1 min-w-0">
                      <span
                        className={`inline-block px-2 sm:px-2.5 py-0.5 rounded-full text-[8px] sm:text-[11px] font-bold mb-1 ${article.badgeClass}`}
                      >
                        {article.category}
                      </span>
                      <h3 className="text-[11px] sm:text-base lg:text-lg font-extrabold text-[#062246] leading-tight group-hover:text-[#0066CC] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-0.5 text-[8.5px] sm:text-xs text-slate-600 leading-snug">
                        {article.summary}
                      </p>
                      <div className="mt-1.5 sm:mt-2 flex items-center gap-3 sm:gap-4 text-[7.5px] sm:text-xs text-slate-500 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9]" />
                          {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9]" />
                          {article.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Right Arrow Circle */}
                    <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#D9ECFF] text-[#062246] group-hover:bg-[#00A8E8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-4 sm:mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setShowAllNews((prev) => (activeCategory === 'All' ? !prev : true));
                }}
                className="inline-flex items-center gap-1.5 px-5 sm:px-7 py-2 sm:py-2.5 rounded-full border border-[#062246]/35 bg-white text-[#062246] font-bold text-xs sm:text-sm hover:border-[#00A8E8] hover:text-[#0066CC] shadow-xs transition-all cursor-pointer"
              >
                {activeCategory === 'All' && showAllNews ? 'Show Less News' : 'View All News'}{' '}
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Article Reader Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-blue-100 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#03152E]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold mb-2 ${selectedArticle.badgeClass}`}
              >
                {selectedArticle.category}
              </span>
              <h3 className="text-lg font-extrabold text-[#062246] leading-snug">
                {selectedArticle.title}
              </h3>
              <div className="mt-1.5 flex items-center gap-4 text-xs text-slate-500">
                <span>{selectedArticle.date}</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {selectedArticle.fullText}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
