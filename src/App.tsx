import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { ScrollToTop } from './components/ScrollToTop';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MinistriesPage } from './pages/MinistriesPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { TermsPage } from './pages/TermsPage';
import { DonationThankYouPage } from './pages/DonationThankYouPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Language } from './types';

function TitleUpdater({ language }: { language: Language }) {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    const pageTitlesZh: Record<string, string> = {
      '/': '首页',
      '/ministries': '五大事工',
      '/gallery': '爱心图集',
      '/about': '关于我们',
      '/contact': '联系我们',
      '/terms': '服务条款与免责声明',
      '/privacy': '隐私政策',
      '/donate/thank-you': '爱心捐赠致谢',
    };
    const pageTitlesEn: Record<string, string> = {
      '/': 'Home',
      '/ministries': 'Ministries',
      '/gallery': 'Gallery',
      '/about': 'About Us',
      '/contact': 'Contact Us',
      '/terms': 'Terms & Disclaimers',
      '/privacy': 'Privacy Policy',
      '/donate/thank-you': 'Donation Gratitude',
    };

    const title = language === 'zh'
      ? `${pageTitlesZh[path] || '页面'} | Power Spring Ministries INC (能量泉)`
      : `${pageTitlesEn[path] || 'Page'} | Power Spring Ministries INC`;

    document.title = title;

    // Dynamic meta description for SPA SEO
    const pageDescriptionsZh: Record<string, string> = {
      '/': '能量泉（Power Spring Ministries）501(c)(3)非营利机构，为中国留学生、学者、家庭及新移民提供机场接送、临时与长者住宿、食物银行、道路救援与身心辅导。',
      '/about': '了解能量泉官方使命宣言、SSFI核心服务群体、三阶段赋能路径与非营利机构资质。',
      '/ministries': '能量泉五大关怀事工：临时应急安居、爱心餐饮与食物银行、出行保障与车辆捐赠援助、社区生活融入及身心健康关怀。',
      '/gallery': '能量泉事工活动剪影纪实：包括大湖洗礼、学者家宴、美丽妈妈小组、科技AI创业论坛及长者探访。',
      '/contact': '联系能量泉负责人 Peter Qu，咨询事工救助、临时安居申请、车辆物资捐赠及志愿者参与。',
      '/terms': '能量泉非营利机构服务条款、免责声明、捐赠退款政策与合规信息。',
      '/privacy': '能量泉隐私保护政策与 Google Analytics 统计说明。',
      '/donate/thank-you': '感谢您对能量泉社区关怀事工的爱心支持与奉献。',
    };
    const pageDescriptionsEn: Record<string, string> = {
      '/': 'Power Spring Ministries is a 501(c)(3) public charity dedicated to serving overseas Chinese students, scholars, families, and immigrants with comprehensive support.',
      '/about': 'Discover Power Spring Ministries mission statement, SSFI focus, three-stage empowerment pathway, and 501(c)(3) non-profit governance.',
      '/ministries': 'Explore our five core community programs: emergency housing, food pantry, mobility support, community integration, and pastoral counseling.',
      '/gallery': 'Photo archive of Power Spring in action: Great Lake baptism, scholar meals, Beautiful Moms, and cross-cultural fellowships.',
      '/contact': 'Get in touch with Executive Director Peter Qu for service inquiries, temporary lodging, vehicle donations, and volunteer partnerships.',
      '/terms': 'Review terms of service, legal disclaimers, and donation policies for Power Spring Ministries INC.',
      '/privacy': 'Read about our privacy protections and analytics disclosures.',
      '/donate/thank-you': 'Heartfelt gratitude for your generous donation to Power Spring Ministries.',
    };

    const desc = language === 'zh'
      ? pageDescriptionsZh[path] || pageDescriptionsZh['/']
      : pageDescriptionsEn[path] || pageDescriptionsEn['/'];

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }
  }, [location.pathname, language]);

  return null;
}

export default function App() {
  const [language, setLanguage] = useState<Language>('zh');

  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <TitleUpdater language={language} />

        <div className="min-h-screen flex flex-col bg-[var(--color-bg-base)] text-slate-900 selection:bg-slate-800 selection:text-white">
          {/* Header Navigation */}
          <Header
            language={language}
            setLanguage={setLanguage}
          />

          {/* Dedicated Page Routes */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage language={language} />} />
              <Route path="/ministries" element={<MinistriesPage language={language} />} />
              <Route path="/gallery" element={<GalleryPage language={language} />} />
              <Route path="/about" element={<AboutPage language={language} />} />
              <Route path="/contact" element={<ContactPage language={language} />} />
              <Route path="/terms" element={<TermsPage language={language} />} />
              <Route path="/privacy" element={<TermsPage language={language} />} />
              <Route path="/donate/thank-you" element={<DonationThankYouPage language={language} />} />
              <Route path="*" element={<NotFoundPage language={language} />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer
            language={language}
            setLanguage={setLanguage}
          />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
