import React, { useState } from 'react';
import {
  LayoutGrid,
  BarChart3,
  Layers,
  GraduationCap,
  Users,
  TrendingUp,
  Star,
  Calendar,
  Clock,
  ArrowRight,
  X,
} from 'lucide-react';
import { HeroWave } from '../components/HeroWave';
import { Reveal } from '../components/Reveal';

const INSIGHT_CATEGORIES = [
  { id: 'All', label: 'All Insights', Icon: LayoutGrid },
  { id: 'Industry Trends', label: 'Industry Trends', Icon: BarChart3 },
  { id: 'Technology', label: 'Technology', Icon: Layers },
  { id: 'Career Growth', label: 'Career Growth', Icon: GraduationCap },
  { id: 'Skill Development', label: 'Skill Development', Icon: Users },
  { id: 'Business & Workforce', label: 'Business & Workforce', Icon: TrendingUp },
];

const FEATURED_INSIGHT = {
  id: 'featured-2026',
  category: 'Technology',
  badgeClass: 'bg-[#00A8E8] text-white',
  title: 'Top Technology Trends to Watch in 2026',
  summary:
    'Explore the key tech trends—AI, cloud, and automation—shaping businesses and career opportunities.',
  fullText:
    'In 2026, enterprise adoption of applied AI, cloud-native architectures, and intelligent workflow automation is redefining every sector. Organizations that invest in continuous upskilling and agile talent pipelines gain a decisive edge.',
  date: 'Dec 24, 2026',
  readTime: '7 min read',
  image: '/images/insights-featured.jpg',
};

const INSIGHTS_LIST = [
  {
    id: 'future-ready-career',
    category: 'Career Growth',
    badgeClass: 'bg-violet-600 text-white',
    title: 'Top Skills to Build a Future-Ready Career in 2026',
    fullText:
      'Employers in 2026 value a combination of core engineering fundamentals, AI fluency, communication, and real-world project execution. Structured internships and hands-on certifications bridge the gap between academics and industry readiness.',
    date: 'Dec 20, 2026',
    readTime: '6 min read',
    image: '/images/insights-skills.jpg?v=2',
  },
  {
    id: 'ai-workplace',
    category: 'Technology',
    badgeClass: 'bg-[#0099E6] text-white',
    title: 'How AI is Transforming the Workplace',
    fullText:
      'AI copilots and automated analytics are augmenting human teams across software engineering, healthcare operations, and HR screening—freeing professionals to focus on high-value problem solving and creative strategy.',
    date: 'Dec 18, 2026',
    readTime: '5 min read',
    image: '/images/insights-ai.jpg?v=2',
  },
  {
    id: 'continuous-learning',
    category: 'Skill Development',
    badgeClass: 'bg-emerald-600 text-white',
    title: 'The Importance of Continuous Learning in Today’s World',
    fullText:
      'Rapid shifts in tools and domain standards mean lifelong learning is essential for sustainable career progression. Bite-sized hybrid modules and mentor-led labs help teams stay current without pausing productivity.',
    date: 'Dec 15, 2026',
    readTime: '4 min read',
    image: '/images/insights-learning.jpg?v=2',
  },
  {
    id: 'workforce-trends',
    category: 'Business & Workforce',
    badgeClass: 'bg-amber-500 text-white',
    title: 'Workforce Trends Every Business Should Know',
    fullText:
      'From flexible project-based staffing to outcome-driven CSR skilling partnerships, forward-looking organizations are building resilient, inclusive talent ecosystems tailored for rapid growth.',
    date: 'Dec 12, 2026',
    readTime: '5 min read',
    image: '/images/insights-workforce.jpg?v=2',
  },
];

export function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedInsight, setSelectedInsight] = useState(null);

  const visibleInsights =
    activeCategory === 'All'
      ? INSIGHTS_LIST
      : activeCategory === 'Industry Trends'
      ? INSIGHTS_LIST
      : INSIGHTS_LIST.filter((item) => item.category === activeCategory);

  return (
    <div className="animate-fade-up">
      {/* Compact Seamless Blended Hero Banner matching image copy 22.png */}
      <section className="relative bg-[#03152E] text-white overflow-hidden">
        <div className="absolute inset-y-0 right-0 w-[62%] sm:w-[56%] lg:w-[50%] pointer-events-none">
          <img
            src="/images/insights-hero.jpg"
            alt="LAVINSYS Insights"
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
            <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#00D2FF] leading-tight animate-hero-enter">
              Insights
            </h1>
            <p className="mt-1.5 sm:mt-2.5 text-[10.5px] sm:text-base text-blue-100/95 leading-snug sm:leading-relaxed animate-hero-enter anim-delay-1">
              Expert perspectives, industry trends and practical knowledge to help you stay ahead.
            </p>
          </div>
        </div>
        <HeroWave />
      </section>

      <div className="relative z-20 -mt-4 sm:-mt-6 bg-white rounded-t-[22px] sm:rounded-t-[32px]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 pb-6 sm:py-7 space-y-4 sm:space-y-6">
          {/* 6 Category Tabs (Single Line) */}
          <div className="grid grid-cols-6 gap-1 sm:gap-3">
            {INSIGHT_CATEGORIES.map(({ id, label, Icon }) => {
              const isActive = activeCategory === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveCategory(id)}
                  className={`rounded-lg sm:rounded-2xl py-1.5 px-0.5 sm:py-3 sm:px-2 flex flex-col items-center justify-center text-center border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#06244D] border-[#06244D] text-white shadow-md'
                      : 'bg-lavinsys-card border-[#D8EBFF] text-[#062246] hover:border-[#00A8E8]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 sm:w-5 sm:h-5 mb-0.5 sm:mb-1 ${
                      isActive ? 'text-[#00D2FF]' : 'text-[#0D62C9]'
                    }`}
                  />
                  <span className="text-[6.5px] sm:text-[11px] font-bold leading-tight">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Featured Insight Dark Navy Banner */}
          <Reveal>
            <section
              onClick={() => setSelectedInsight(FEATURED_INSIGHT)}
              className="relative overflow-hidden rounded-2xl bg-[#03152E] text-white shadow-xl cursor-pointer group"
            >
              <div className="absolute inset-y-0 right-0 w-[58%] sm:w-[56%] lg:w-[52%] flex justify-end pointer-events-none">
                <img
                  src={FEATURED_INSIGHT.image}
                  alt={FEATURED_INSIGHT.title}
                  style={{
                    maskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 22%, black 44%)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 22%, black 44%)',
                  }}
                  className="w-full sm:w-auto sm:max-w-full h-full object-cover object-right sm:object-contain sm:object-right group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="relative z-10 p-4 sm:p-6 lg:p-8 max-w-[62%] sm:max-w-lg">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00A8E8] text-white text-[9px] sm:text-xs font-bold mb-2">
                  <Star className="w-3 h-3 fill-current" /> Featured Insight
                </span>
                <h2 className="text-sm sm:text-2xl font-extrabold leading-tight">
                  {FEATURED_INSIGHT.title}
                </h2>
                <p className="mt-1 sm:mt-2 text-[9px] sm:text-xs lg:text-sm text-blue-100/90 leading-snug">
                  {FEATURED_INSIGHT.summary}
                </p>
                <button
                  type="button"
                  className="mt-2.5 sm:mt-4 inline-flex items-center gap-1 px-3 sm:px-5 py-1 sm:py-2 rounded-full bg-white text-[#062246] font-bold text-[9.5px] sm:text-xs shadow-md group-hover:bg-[#00D2FF] group-hover:text-[#03152E] transition-colors cursor-pointer"
                >
                  Read Insight <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </section>
          </Reveal>

          {/* Latest Insights 2-Col Grid */}
          <section>
            <div className="mb-3 sm:mb-5">
              <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold text-[#062246]">
                Latest <span className="text-[#0088CC]">Insights</span>
              </h2>
              <div className="w-10 sm:w-14 h-0.5 sm:h-1 bg-[#00C6FF] rounded-full mt-1" />
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
              {visibleInsights.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 60} className="h-full">
                  <div
                    onClick={() => setSelectedInsight(item)}
                    className="h-full group bg-lavinsys-card border border-[#D8EBFF] rounded-xl sm:rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    <div className="relative aspect-[466/144] overflow-hidden bg-[#041B3B] shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top scale-[1.04] group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-2 sm:p-4 flex-1 flex flex-col">
                      <span
                        className={`self-start mb-1 sm:mb-1.5 px-2 sm:px-2.5 py-0.5 rounded-full text-[7.5px] sm:text-[10px] font-bold shadow-xs ${item.badgeClass}`}
                      >
                        {item.category}
                      </span>
                      <h3 className="text-[10px] sm:text-base font-extrabold text-[#062246] leading-snug group-hover:text-[#0066CC] transition-colors">
                        {item.title}
                      </h3>
                      <div className="mt-auto pt-2 sm:pt-3 flex items-center justify-between gap-1 text-[7.5px] sm:text-xs text-slate-500 font-medium">
                        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                          <span className="inline-flex items-center gap-0.5 sm:gap-1">
                            <Calendar className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9]" />
                            {item.date}
                          </span>
                          <span className="inline-flex items-center gap-0.5 sm:gap-1">
                            <Clock className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-[#0D62C9]" />
                            {item.readTime}
                          </span>
                        </div>
                        <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-[#D9ECFF] text-[#062246] group-hover:bg-[#00A8E8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <ArrowRight className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Insight Reader Modal */}
      {selectedInsight && (
        <div
          className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedInsight(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-blue-100 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#03152E]">
              <img
                src={selectedInsight.image}
                alt={selectedInsight.title}
                className="w-full h-full object-cover object-center"
              />
              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                aria-label="Close insight"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white hover:bg-black/75 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold mb-2 ${selectedInsight.badgeClass}`}
              >
                {selectedInsight.category}
              </span>
              <h3 className="text-lg font-extrabold text-[#062246] leading-snug">
                {selectedInsight.title}
              </h3>
              <div className="mt-1.5 flex items-center gap-4 text-xs text-slate-500">
                <span>{selectedInsight.date}</span>
                <span>{selectedInsight.readTime}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {selectedInsight.fullText}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
