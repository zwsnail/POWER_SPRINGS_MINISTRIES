import React from 'react';
import { useNavigate } from 'react-router-dom';
import { translations } from '../locales/translations';
import { Language } from '../types';
import { Hero } from '../components/Hero';
import { ImpactStats } from '../components/ImpactStats';
import { SaturdaySeminarBanner } from '../components/SaturdaySeminarBanner';
import { SpringWaveDivider, CloudWaterMotif, CrossOliveDivider, ChristianCrossMotif } from '../components/WaterMotifs';
import { ScrollReveal } from '../components/ScrollReveal';
import { 
  ArrowRight, 
  Layers, 
  Images, 
  ShieldCheck, 
  PhoneCall,
  Mail
} from 'lucide-react';

interface HomePageProps {
  language: Language;
}

export const HomePage: React.FC<HomePageProps> = ({ language }) => {
  const navigate = useNavigate();
  const t = translations[language];

  return (
    <div className="animate-in fade-in duration-200">
      {/* 1. Hero Section (Clean dark gradient matching PageHeader) */}
      <Hero language={language} />

      {/* Official Mission Statement Highlight Strip */}
      <section className="bg-white border-b border-slate-200/80 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="blur" delay={50}>
            <div className="bg-gradient-to-r from-slate-50 via-amber-50/30 to-slate-50 border border-slate-200/90 rounded-[8px] p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-2xs text-center flex flex-col items-center">
              <div className="space-y-4 max-w-4xl mx-auto flex flex-col items-center text-center">
                <div>
                  <span className="text-xs uppercase tracking-widest text-accent-theme font-mono font-semibold px-3 py-1 bg-accent-theme/10 rounded-full border border-accent-theme/20 inline-flex items-center justify-center">
                    {language === 'zh' ? '官方使命宣言 · Mission Statement' : 'Official Mission Statement'}
                  </span>
                </div>
                <blockquote className="font-serif text-slate-900 text-lg sm:text-xl lg:text-2xl font-bold leading-relaxed italic border-y border-accent-theme/30 py-3.5 px-4 sm:px-6 max-w-3xl mx-auto text-center">
                  "{language === 'zh'
                    ? '能量泉致力于为海外中国留学生、学者、家庭及新移民群体（SSFI）提供全方位的支持与关怀：涵盖机场接机、临时与长期安居、食物物资、交通接送、职业发展及身心健康辅导，助力每一个人安居落脚、立足成长、蓬勃发展！'
                    : 'Power Spring Ministries is dedicated to serve overseas Chinese students, scholars, families and immigrants(SSFI) with comprehensive support: airport pick up, temporary and long-term housing, foods, rides, career and health counseling to help individuals to settle down, to build up and thrive!'}"
                </blockquote>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Real Milestone & Impact Stats */}
      <ImpactStats language={language} />

      {/* 3. Saturday Zoom Pastoral Counseling Banner */}
      <SaturdaySeminarBanner
        language={language}
        onJoinZoom={() => {
          window.location.href = `mailto:peterqu@powerspring.org?subject=${encodeURIComponent(language === 'zh' ? '预约参加周六Zoom心灵辅导' : 'Request Saturday Zoom Counseling Details')}`;
        }}
      />

      {/* 4. Classical Institutional Navigation Grid */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Box 1: Core Ministries */}
            <ScrollReveal delay={0} className="h-full">
              <div className="bg-white p-5 sm:p-7 rounded-[8px] border border-slate-200 border-t-2 border-t-primary-theme hover:border-primary-theme/50 transition-colors flex flex-col justify-between shadow-xs h-full">
                <div>
                  <div className="w-10 h-10 border border-slate-200 rounded-[6px] bg-slate-50 text-slate-700 flex items-center justify-center mb-4">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 mb-2 tracking-normal">
                    {language === 'zh' ? '核心关怀事工' : 'Core Ministries'}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {language === 'zh' 
                      ? '以晚餐查经、心灵关怀、安顿生活、社区慈善与环球宣教，陪伴初到异国的朋友安顿下来、认识信仰、融入社区。'
                      : 'Dinner Bible Study, Soul Care, Life Settlement Support, Community Charity, and Global Missions — walking with newcomers as they settle in, grow in faith, and join the community.'}
                  </p>
                </div>

                <button
                  onClick={() => navigate('/ministries')}
                  className="btn-secondary w-full py-2.5 rounded-[6px] text-xs font-semibold tracking-wide flex items-center justify-center gap-2 cursor-pointer hover:border-primary-theme/60 hover:text-primary-theme group transition-all shadow-2xs"
                >
                  <span>{language === 'zh' ? '查看事工详情' : 'Explore Ministries'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary-theme group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>
            </ScrollReveal>

            {/* Box 2: Photo Gallery Preview */}
            <ScrollReveal delay={100} className="h-full">
              <div className="bg-white p-5 sm:p-7 rounded-[8px] border border-slate-200 border-t-2 border-t-primary-theme hover:border-primary-theme/50 transition-colors flex flex-col justify-between shadow-xs h-full">
                <div>
                  <div className="w-10 h-10 border border-slate-200 rounded-[6px] bg-slate-50 text-slate-700 flex items-center justify-center mb-4">
                    <Images className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 mb-2 tracking-normal">
                    {language === 'zh' ? '爱心图集 · 见证温暖足迹' : 'Our Gallery · Moments of Love'}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {language === 'zh'
                      ? '浏览社区安居、查经聚会餐饮、长者陪伴、道路救援以及每周心灵辅导研讨会的温暖剪影。'
                      : 'Browse through our visual moments of warm meals at Bible studies, shelter hosting, senior care, and seminar gatherings.'}
                  </p>
                </div>

                <button
                  onClick={() => navigate('/gallery')}
                  className="btn-secondary w-full py-2.5 rounded-[6px] text-xs font-semibold tracking-wide flex items-center justify-center gap-2 cursor-pointer hover:border-primary-theme/60 hover:text-primary-theme group transition-all shadow-2xs"
                >
                  <span>{language === 'zh' ? '浏览活动图集' : 'View Visual Gallery'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary-theme group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>
            </ScrollReveal>

            {/* Box 3: Leadership & About Us */}
            <ScrollReveal delay={200} className="h-full">
              <div className="bg-white p-5 sm:p-7 rounded-[8px] border border-slate-200 border-t-2 border-t-primary-theme hover:border-primary-theme/50 transition-colors flex flex-col justify-between shadow-xs h-full">
                <div>
                  <div className="w-10 h-10 border border-slate-200 rounded-[6px] bg-slate-50 text-slate-700 flex items-center justify-center mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-slate-900 mb-2 tracking-normal">
                    {language === 'zh' ? '了解我们 · Peter & 社区事工' : 'About Us · Leadership & Vision'}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {language === 'zh'
                      ? '了解能量泉的异象与使命，以及负责人 Peter 长期深耕社区的关怀服事历程。'
                      : 'Learn about our mission, vision, and director Peter’s long-standing dedication to community care.'}
                  </p>
                </div>

                <button
                  onClick={() => navigate('/about')}
                  className="btn-secondary w-full py-2.5 rounded-[6px] text-xs font-semibold tracking-wide flex items-center justify-center gap-2 cursor-pointer hover:border-primary-theme/60 hover:text-primary-theme group transition-all shadow-2xs"
                >
                  <span>{language === 'zh' ? '了解机构与团队' : 'Read Our Story'}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary-theme group-hover:translate-x-0.5 transition-all" />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. Dignified Direct Contact Banner with subtle water and cross motif */}
      <section className="py-14 sm:py-16 bg-slate-900 text-white border-t border-slate-800 relative overflow-hidden">
        {/* 极简十字架微水印 (左下) */}
        <div className="absolute -left-4 sm:left-10 -bottom-4 pointer-events-none opacity-10 sm:opacity-15 text-accent-theme">
          <ChristianCrossMotif className="w-36 h-48 sm:w-44 sm:h-56" strokeWidth={1.0} />
        </div>

        {/* 极简流水微水印 (右侧) */}
        <div className="absolute right-4 sm:right-16 top-1/2 -translate-y-1/2 pointer-events-none opacity-10 sm:opacity-15 text-accent-theme">
          <CloudWaterMotif className="w-52 h-26 sm:w-64 sm:h-32" strokeWidth={1.0} />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5 relative z-10">
          <ScrollReveal delay={0}>
            <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-widest text-accent-theme font-mono font-semibold">
              <span>✝</span>
              <span>GET IN TOUCH</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold tracking-normal">
              {language === 'zh' 
                ? '欢迎与能量泉取得联系' 
                : 'Get in Touch with Power Spring Ministries'}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <CrossOliveDivider className="my-2.5" lineWidth="w-12 sm:w-16" />
          </ScrollReveal>

          <ScrollReveal delay={220}>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {language === 'zh'
                ? '如需咨询事工服务、了解周六心灵辅导讲座或任何社区交流，请随时通过联系页面与我们联络。'
                : 'For inquiries about our ministries, Saturday spiritual & pastoral counseling seminars, or general questions, please reach out.'}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={280}>
            <div className="pt-2 flex flex-wrap justify-center items-center gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="bg-primary-theme hover:bg-primary-theme-hover text-white font-semibold px-7 py-3 rounded-xs text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer tracking-wide w-full sm:w-auto shadow-md"
              >
                <Mail className="w-4 h-4" />
                <span>{language === 'zh' ? '前往联系页面' : 'Go to Contact Page'}</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};


