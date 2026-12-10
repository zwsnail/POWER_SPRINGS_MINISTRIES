import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { translations } from '../locales/translations';
import { Language } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { 
  Home, 
  Utensils, 
  Car, 
  BookOpen, 
  Video, 
  HeartHandshake,
  Users,
  Globe,
  ArrowRight
} from 'lucide-react';

interface MinistriesSectionProps {
  language: Language;
  onRequestService?: (ministryId: string) => void;
  hideHeader?: boolean;
}

const getMinistryCardId = (id: string) => `ministry-${id.replace(/_/g, '-')}`;

export const MinistriesSection: React.FC<MinistriesSectionProps> = ({
  language,
  hideHeader = false,
}) => {
  const t = translations[language];
  const s = t.saturdaySeminar;
  const location = useLocation();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  useEffect(() => {
    if (location.hash && location.hash.startsWith('#ministry-')) {
      setSelectedFilter('all');
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const getMinistryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className="w-4 h-4" />;
      case 'Utensils':
        return <Utensils className="w-4 h-4" />;
      case 'Car':
        return <Car className="w-4 h-4" />;
      case 'BookOpen':
        return <BookOpen className="w-4 h-4" />;
      case 'Video':
        return <Video className="w-4 h-4" />;
      case 'Users':
        return <Users className="w-4 h-4" />;
      case 'Globe':
        return <Globe className="w-4 h-4" />;
      default:
        return <HeartHandshake className="w-4 h-4" />;
    }
  };

  const filteredItems = selectedFilter === 'all'
    ? t.ministries.items
    : t.ministries.items.filter((item) => item.id === selectedFilter);

  return (
    <section id="ministries" className={`${hideHeader ? 'py-16 sm:py-20' : 'py-24 sm:py-32'} bg-[#FBFBF8] border-b border-slate-200/70`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Generous Negative Space */}
        {!hideHeader && (
          <ScrollReveal delay={0}>
            <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20 flex flex-col items-center">
              <div className="text-xs uppercase tracking-widest text-slate-400 font-mono font-medium mb-3">
                {language === 'zh' ? '关怀事工与服事项目' : 'MINISTRY PROGRAMS & INITIATIVES'}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 tracking-tight leading-tight text-center">
                {t.ministries.sectionTitle}
              </h2>
              <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed font-light text-center">
                {t.ministries.sectionSubtitle}
              </p>
            </div>
          </ScrollReveal>
        )}

        {/* Filter Controls: Linear-style Segmented Buttons (Centered) */}
        <ScrollReveal delay={hideHeader ? 0 : 80}>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-12 bg-slate-100/80 p-1.5 rounded-[8px] border border-slate-200/80 mx-auto w-fit max-w-full">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 sm:px-3.5 py-1.5 rounded-[6px] text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {language === 'zh' ? '全部 5 大事工' : 'All 5 Ministries'}
            </button>
            {t.ministries.items.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedFilter(item.id)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-[6px] text-xs sm:text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                  selectedFilter === item.id
                    ? 'bg-white text-slate-900 shadow-2xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {getMinistryIcon(item.icon)}
                <span>{language === 'zh' ? item.titleZh : item.titleEn}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Ministry Cards with 8px radius, generous padding & subtle diffuse shadows */}
        <div className="space-y-8 sm:space-y-10">
          {filteredItems.map((item, idx) => {
            const itemNumber = t.ministries.items.findIndex((m) => m.id === item.id) + 1;
            const hasImage = Boolean(item.image);
            const cardId = getMinistryCardId(item.id);

            return (
              <ScrollReveal
                key={item.id}
                delay={idx * 80}
              >
                <div
                  id={cardId}
                  className="scroll-mt-24 craft-card p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center"
                >
                  {/* Image side (only rendered when photo is provided) */}
                  {hasImage && (
                    <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="relative rounded-[8px] overflow-hidden border border-slate-200/80 h-64 sm:h-72 lg:h-80 shadow-xs">
                        <img
                          src={item.image}
                          alt={language === 'zh'
                            ? `${item.titleZh} | 能量泉社区关怀事工`
                            : `${item.titleEn} | Power Spring Ministries`}
                          title={language === 'zh' ? item.titleZh : item.titleEn}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  )}

                  {/* Content side */}
                  <div className={`${hasImage ? `lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}` : 'lg:col-span-12'} space-y-4 sm:space-y-5`}>
                    <div className="pb-3 border-b border-slate-100">
                      <h3 className="font-serif font-bold text-xl sm:text-2xl lg:text-3xl text-slate-900 tracking-tight flex items-center gap-2">
                        <span className="text-slate-400 font-mono text-base font-normal">0{itemNumber}.</span>
                        <span>{language === 'zh' ? item.titleZh : item.titleEn}</span>
                      </h3>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
                      {language === 'zh' ? item.summaryZh : item.summaryEn}
                    </p>

                    {/* Expanded ministry highlights for ministries other than Soul Care */}
                    {item.id !== 'soul_care' && (language === 'zh' ? item.detailsZh : item.detailsEn)?.length ? (
                      <div className="bg-slate-50/90 rounded-[6px] p-4 sm:p-5 border border-slate-200/80">
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                          {(language === 'zh' ? item.detailsZh : item.detailsEn)!.map((detail, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary-theme shrink-0 mt-2" />
                              <span className="leading-relaxed">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}

                    {/* Shared Saturday Zoom Lecture detailed introduction inside Soul Care */}
                    {item.id === 'soul_care' && (
                      <div className="bg-slate-50/90 rounded-[6px] p-4 sm:p-5 border border-slate-200/80 space-y-3.5">
                        <div className="space-y-1.5">
                          <div className="text-xs sm:text-sm font-semibold text-slate-900">
                            {s.subtitle}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {s.desc}
                          </p>
                          <ul className="space-y-1 pt-1 text-xs sm:text-sm text-slate-600">
                            {s.features.map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary-theme shrink-0 mt-1.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="text-xs sm:text-sm text-slate-700 font-medium pt-1">
                            {s.scheduleTime}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <a
                            href={s.zoomUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary px-5 py-2.5 rounded-[6px] text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
                          >
                            <Video className="w-4 h-4" />
                            <span>{s.btnJoin}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-700 font-mono bg-white px-3.5 py-2 rounded-[6px] border border-slate-200/80">
                            <span>{s.meetingIdLabel}{language === 'zh' ? '：' : ': '}<strong className="text-slate-900">{s.meetingId}</strong></span>
                            <span className="text-slate-300 hidden sm:inline">|</span>
                            <span>{s.passcodeLabel}{language === 'zh' ? '：' : ': '}<strong className="text-slate-900">{s.passcode}</strong></span>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
