import ClickSpark from '@/components/home/ClickSpark';
import EffectsWorld from '@/components/home/EffectsWorld';
import KineticHeading from '@/components/home/KineticHeading';
import TradeThread from '@/components/home/TradeThread';
import {
  ART,
  BENEFITS,
  BUSINESS_PARTNERS,
  INDIA_NETWORK,
  LINKS,
  PUBLIC_SECTOR_NETWORK,
  STATS,
} from '@/components/inzbc/content';
import Footer from '@/components/inzbc/Footer';
import { NEWS_POSTS } from '@/components/inzbc/news';
import { NewsArticleDialog, useNewsDialog } from '@/components/inzbc/News';
import { NAV } from '@/components/inzbc/pages';
import { Image } from '@/components/ui/image';
import { submitSiteForm, type SiteFormStatus } from '@/lib/siteForms';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Menu,
  UsersRound,
  X,
} from 'lucide-react';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

/**
 * INZBC homepage.
 *
 * This file deliberately owns its visual and motion system. Inner routes retain their
 * established shell while the homepage can be art-directed as one editorial experience.
 * Factual claims stay sourced, and unfinished integrations are presented honestly.
 */

const HOME_PATHWAYS = [
  {
    number: '01',
    title: 'Understand the FTA',
    body: 'The agreement, its status and the implications for New Zealand businesses.',
    href: '/fta',
    icon: Globe2,
    featured: true,
  },
  {
    number: '02',
    title: 'Enter the network',
    body: 'Advocacy, introductions, market intelligence and a bilateral member community.',
    href: '/membership',
    icon: UsersRound,
    featured: false,
  },
  {
    number: '03',
    title: 'Meet the market',
    body: 'Briefings, delegations, networking and the annual INZBC Summit.',
    href: '/events',
    icon: CalendarDays,
    featured: false,
  },
  {
    number: '04',
    title: 'Read the relationship',
    body: 'Reports, news, magazines and trade intelligence from both sides of the corridor.',
    href: '/publications',
    icon: BookOpenText,
    featured: false,
  },
] as const;

const HOME_STATS = [
  {
    figure: STATS[0].figure,
    label: STATS[0].label,
    note: 'Year ended December 2025.',
  },
  {
    figure: STATS[1].figure,
    label: STATS[1].label,
    note: 'Receiving tariff elimination or reduction.',
  },
  {
    figure: STATS[2].figure,
    label: STATS[2].label,
    note: 'Since 20 October 2026, when the agreement entered into force.',
  },
] as const;

const EVENT_PHOTOS = [
  {
    src: '/events/modi-luxon-delegation-auckland-2026.jpeg',
    alt: 'Prime Ministers Narendra Modi and Christopher Luxon with the New Zealand and India delegations in Auckland',
    width: 2048,
    height: 1366,
  },
  {
    src: '/events/modi-luxon-address-auckland-2026.jpeg',
    alt: 'Prime Ministers Narendra Modi and Christopher Luxon addressing guests in Auckland',
    width: 1600,
    height: 1200,
  },
  {
    src: '/events/inzbc-welcome-auckland-2026.jpeg',
    alt: 'INZBC Chief Executive Sunil Kaushal and delegates at the welcome for the Indian Prime Minister in Auckland',
    width: 2048,
    height: 1536,
  },
] as const;

/** Real INZBC event photography — none repeated from EVENT_PHOTOS above, which already
    covers the Modi visit collage elsewhere on this page. Sourced from the same places every
    other photo on this site is (Sunil's Drive uploads, the old site's own blog covers), not
    a fresh scrape — inzbc.org has no separate photo-gallery page, and its Facebook albums
    sit behind a login wall, so there is nothing further to pull from either. The first two
    (signing ceremony, Luxon/Goyal) are from Sunil's newest upload (15 Oct 2026) and are also
    used in the Membership page's photo showcase — on Sunil's instruction, not exclusive to
    one page. */
const GUJARAT_ENERGY_ROUNDTABLE =
  'Energy Sector Business Leaders Roundtable with the visiting Energy delegation from Gujarat led by Hon Shri Rushikesh Ganeshbhai Patel, Minister of Energy and Petrochemicals Department for the Government of Gujarat'

/** Annual Address video carousel with one 16:9 player and expandable details per slide. */
function VideoCarousel() {
  const videoSlides = [
    {
      title: 'INZBC Annual Address 2026 | Event Highlights',
      caption: 'Highlights from the INZBC Annual Address 2026, held on 4 December at Auckland University of Technology, bringing together business leaders, government representatives and industry experts to celebrate India-New Zealand engagement.',
      moreInfo: 'The India New Zealand Business Council hosted its Annual Address and End of Year Gathering on 4 December 2026 at Auckland University of Technology (AUT). The event brought together business leaders, diplomatic representatives and industry experts to discuss India-New Zealand business relations, trade, investment and collaboration. The video captures highlights from the keynote address, leadership presentations, industry panel discussion and event proceedings.',
      src: 'https://video.wixstatic.com/video/df219d_1467e72d49ce42aa8d4b19c8f86e08a1/file',
      poster: 'https://static.wixstatic.com/media/df219d_bd6f4d19a7ad4c338e68523b70541f2e~mv2.jpg',
      posterDescription: 'Indian High Commissioner Muanpuii Saiawi speaking at the INZBC Annual Address 2026 at Auckland University of Technology.',
    },
    {
      title: 'INZBC Annual Address 2026 | Amy Malcolm',
      caption: 'Highlights from the host’s welcome by Amy Malcolm, Assistant Vice-Chancellor Engagement and Head of the Vice-Chancellor’s Office at Auckland University of Technology (AUT), at the INZBC Annual Address 2026.',
      moreInfo: 'Welcoming guests to AUT on 4 December 2026, Amy Malcolm spoke about how education, research, entrepreneurship, trade and personal connections are strengthening the New Zealand–India relationship. She said AUT was home to more than 800 Indian students and counted more than 7,000 graduates who hold Indian citizenship among its alumni.',
      src: 'https://video.wixstatic.com/video/df219d_7298efce23104bd0ba2cac5056d39955/file',
      poster: 'https://static.wixstatic.com/media/df219d_5faa5b29f57d499b821044541495aaaf~mv2.jpg',
      posterDescription: 'Amy Malcolm delivering her welcome address at the lectern at Auckland University of Technology.',
    },
    {
      title: 'INZBC Annual Address 2026 | Her Excellency Muanpuii Saiawi',
      caption: 'Highlights from the keynote address by Her Excellency Muanpuii Saiawi, High Commissioner of India to New Zealand, at the INZBC Annual Address 2026.',
      moreInfo: 'Speaking at Auckland University of Technology on 4 December 2026, the High Commissioner looked at what India and New Zealand can build together following the signing of the Free Trade Agreement. She highlighted India’s scale, capital, digital capability and manufacturing strength, and pointed to science, technology and innovation as areas where the two countries can combine their strengths.',
      src: 'https://video.wixstatic.com/video/df219d_ab51500b9387496a9e4904fba4cf53b9/file',
      poster: 'https://static.wixstatic.com/media/df219d_f03fe5434ebf4e11bd6e89b099bcdf7d~mv2.jpg',
      posterDescription: 'Indian High Commissioner Muanpuii Saiawi delivering her keynote at the lectern at Auckland University of Technology.',
    },
    {
      title: 'INZBC Annual Address 2026 | Panel Discussion Highlights',
      caption: 'Business and industry leaders share their perspectives on India-New Zealand engagement, emerging opportunities and future collaboration at the INZBC Annual Address 2026, held at AUT Auckland on 4 December.',
      moreInfo: (
        <>
          <p>The India New Zealand Business Council brought together leaders from business, government, banking, sport and industry for a panel discussion at its Annual Address 2026, held on 4 December at Auckland University of Technology. INZBC Chair Bharat Chawla moderated the discussion on opportunities to strengthen India–New Zealand engagement.</p>
          <p><strong>Moderator</strong> Bharat Chawla, Chair, India New Zealand Business Council.</p>
          <p><strong>Panellists</strong></p>
          <ul style={{ listStyleType: 'disc', paddingInlineStart: '1.5rem' }}>
            <li>Ajaz Patel, BLACKCAPS cricketer</li>
            <li>Tyler Hammond, Director, Tiraki Wines</li>
            <li>Mike Stephens, Special Advisor, Industry Growth, Ministry for Primary Industries</li>
            <li>Karthik Maheshwaram, President, Telangana Chambers of Commerce and Industry (TECCI)</li>
            <li>Franky Wang, Head of Asia Business Activation, Bank of New Zealand</li>
          </ul>
          <p><strong>Discussion themes</strong></p>
          <ul style={{ listStyleType: 'disc', paddingInlineStart: '1.5rem' }}>
            <li>Preparing New Zealand businesses to enter the Indian market</li>
            <li>Developing the market for New Zealand wine in India</li>
            <li>Maintaining consistent quality and supply in primary industries</li>
            <li>How sport and technology can support stronger ties</li>
          </ul>
          <p><a href="/fta" className="underline">INZBC’s FTA business guidance</a></p>
          <p><a href="/news/inzbc-annual-address-2026-nz-india-fta" className="underline">Read the Annual Address thought leadership article</a></p>
        </>
      ),
      src: 'https://video.wixstatic.com/video/df219d_56de8cb1eedc456bb6f99070e404cfb2/file',
      poster: 'https://static.wixstatic.com/media/df219d_0fc151bd89914800932a322970bf63ec~mv2.jpg',
      posterDescription: 'Audience view of the INZBC Annual Address 2026 moderator and panellists on stage at Auckland University of Technology.',
    },
  ] as const;

  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const goToSlide = (index: number) => {
    // Pause the current video before switching
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    goToSlide((currentSlide - 1 + videoSlides.length) % videoSlides.length);
  };

  const goToNext = () => {
    goToSlide((currentSlide + 1) % videoSlides.length);
  };

  const slide = videoSlides[currentSlide];

  return (
    <div className="home-gallery__video-carousel">
      <div className="home-gallery__video-container">
        <div className="home-gallery__video-wrapper" key={`video-${currentSlide}`}>
          <video
            ref={videoRef}
            preload="none"
            poster={slide.poster}
            controls
            controlsList="nodownload"
            className="home-gallery__video"
            playsInline
            aria-labelledby={`video-carousel-title-${currentSlide}`}
            aria-describedby={`video-carousel-caption-${currentSlide} video-carousel-poster-${currentSlide}`}
          >
            <source src={slide.src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <button
            type="button"
            aria-label="Previous video"
            className="home-gallery__nav home-gallery__nav--prev"
            onClick={goToPrevious}
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <button
            type="button"
            aria-label="Next video"
            className="home-gallery__nav home-gallery__nav--next"
            onClick={goToNext}
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      </div>

      {/* Video info and slide indicator */}
      <div className="home-gallery__video-info">
        <span id={`video-carousel-poster-${currentSlide}`} hidden>
          {slide.posterDescription}
        </span>
        <h3 id={`video-carousel-title-${currentSlide}`} className="home-gallery__video-title">
          {slide.title}
        </h3>
        <p id={`video-carousel-caption-${currentSlide}`} className="home-gallery__video-caption">
          {slide.caption}
        </p>
        <details key={`details-${currentSlide}`} className="home-gallery__video-details">
          <summary>More information</summary>
          {typeof slide.moreInfo === 'string' ? <p>{slide.moreInfo}</p> : slide.moreInfo}
        </details>
        <div className="home-gallery__video-indicator" aria-live="polite" aria-atomic="true">
          {currentSlide + 1} / {videoSlides.length}
        </div>
      </div>
    </div>
  );
}

const GALLERY_PHOTOS = [
  // 6 new photos added 7 Dec 2026 - INZBC Annual Address 2026 at AUT Auckland
  // Prepended to existing 56 photos (15 from Nov 28 + 14 from Nov 23 + 27 original)
  {
    src: 'https://static.wixstatic.com/media/df219d_b1d8392a25174156ab6b8d744da56a72~mv2.jpg',
    alt: 'Audience members face the stage at Auckland University of Technology, viewed from the back of the room.',
    caption: 'Business, government and industry guests gather at Auckland University of Technology for the INZBC Annual Address 2026.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_ffe2508147634ffa89fb71ec96c8806e~mv2.jpg',
    alt: 'Muanpuii Saiawi speaks at the AUT lectern beside the Indian and New Zealand flags.',
    caption: 'Her Excellency Muanpuii Saiawi, High Commissioner of India to New Zealand, speaks at the INZBC Annual Address 2026.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_18a7de9253d64f7cb8021ee7921da08a~mv2.jpg',
    alt: 'Bharat Chawla is at the lectern while five panellists sit on stage facing the audience.',
    caption: 'INZBC Chair Bharat Chawla moderates Beyond the FTA: Turning Opportunity into Growth, a discussion with panellists from business, banking, government and sport.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_7063f6ddf7d44d0ab7f6478ef9959ad6~mv2.jpeg',
    alt: 'Ajaz Patel and INZBC board members pose around the AUT lectern in front of the Indian and New Zealand flags.',
    caption: 'INZBC board members join BLACKCAPS cricketer and Annual Address panellist Ajaz Patel for a group photograph at AUT in Auckland.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_add6f27fcd6b4f0bafd6e28f32c1d3e0~mv2.jpeg',
    alt: 'Two representatives sign documents at a table while guests stand behind them.',
    caption: 'INZBC and the Telangana Chambers of Commerce and Industry sign a memorandum of understanding to strengthen business links and commercial cooperation between New Zealand and India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_916946b3aeae4b55921d315af91d23e8~mv2.jpg',
    alt: 'Six people stand beside the AUT lectern, with the Indian and New Zealand flags behind them.',
    caption: 'INZBC board members join representatives from Bank of New Zealand and the University of Canterbury, alongside India\'s High Commissioner, at the Annual Address 2026.',
    fit: 'contain',
  },
  // 15 new photos added 28 Nov 2026 - New Zealand–India Business, Sport and Innovation Summit
  // Prepended to existing 41 photos
  {
    src: 'https://static.wixstatic.com/media/df219d_85c8bc7f6e444a74bc26dc9f37c9e0e2~mv2.jpg',
    alt: 'Sunil Kaushal and P.K.S.V. Sagar seated on stage in conversation at the Auckland summit.',
    caption: 'INZBC Chief Executive Sunil Kaushal leads a conversation with P.K.S.V. Sagar, President of GMR Sports, on what New Zealand businesses can learn from India about scale, innovation and market development.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_f71aa40dee9a45a49db8f564fe14b779~mv2.jpeg',
    alt: 'Summit group poses in front of the New Zealand–India Business, Sport and Innovation Summit backdrop.',
    caption: 'Representatives from Sport New Zealand and INZBC join India\'s High Commissioner to New Zealand, Ms Muanpuii Saiawi, for a group photograph at the summit.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_ce4d331447324bbfb86047db98c41ec7~mv2.jpg',
    alt: 'Bharat Chawla holds a microphone alongside three panellists during the Market Acceleration session.',
    caption: 'INZBC Chair Bharat Chawla joins the Market Acceleration panel to discuss practical lessons for New Zealand businesses entering and growing in India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_64d1206e33cb4cc69b07a9f8b334a22c~mv2.jpg',
    alt: 'Ajinkya Rahane, Grant Elliott and Gemma McCaw seated with the moderator on the summit stage.',
    caption: 'Former India Test captain Ajinkya Rahane, former BLACKCAPS cricketer Grant Elliott and three-time Olympian Gemma McCaw take part in a summit discussion marking 100 years of sporting ties between New Zealand and India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_cb1df4a0f9c04e049d73e5255ab9a9c6~mv2.jpg',
    alt: 'Bharat Chawla seated on stage holding a microphone.',
    caption: 'INZBC Chair Bharat Chawla takes part in the Market Acceleration discussion on entering and growing in the Indian market.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_b6d7225d33344149ae5d498ec97c774e~mv2.jpg',
    alt: 'Four panellists on stage during the food and beverage session.',
    caption: 'Panellists discuss how food, culture and commerce can help build business relationships between New Zealand and India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_ab08572de9914448854613f616058cc1~mv2.jpg',
    alt: 'Four panellists seated on stage during the innovation session.',
    caption: 'The innovation panel explores how New Zealand businesses can grow their ideas in the Indian market.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_c2533e0fd3a642338597a75d216331e6~mv2.jpg',
    alt: 'Ashok Krish addresses the summit audience from the stage.',
    caption: 'Ashok Krish, who leads the AI practice at Tata Consultancy Services, speaks at the Auckland summit.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_e35926b819174901aabbd9d2d8ecdcdb~mv2.jpg',
    alt: 'Four panellists seated on stage during the education session.',
    caption: 'The education panel discusses how student connections can grow into longer-term partnerships between New Zealand and India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_a8d5231319e045bd8ad63c67737edf72~mv2.jpg',
    alt: 'Five panellists seated on stage during the visitor economy session.',
    caption: 'Panellists explore opportunities to grow tourism from India to New Zealand, including the role of travel connections.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_05d5b9c5e1da4eeba370be7716c0f461~mv2.jpg',
    alt: 'Rahul Bose speaks at a lectern surrounded by greenery.',
    caption: 'Rahul Bose, President of Rugby India, addresses summit guests from the lectern.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_31b1269f31cb4cbfb32e3c43385e6167~mv2.jpg',
    alt: 'Ajinkya Rahane, Gemma McCaw and Grant Elliott seated together on stage.',
    caption: 'Former India Test captain Ajinkya Rahane, three-time Olympian Gemma McCaw and former BLACKCAPS cricketer Grant Elliott share the stage in Auckland.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_5299f2d60188473491b46aa0f09ba6aa~mv2.jpg',
    alt: 'Sunil Kaushal and P.K.S.V. Sagar stand together on the summit stage.',
    caption: 'INZBC Chief Executive Sunil Kaushal and GMR Sports President P.K.S.V. Sagar pose together on the summit stage.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_d7b845da684b46bf9bf41744e63ff217~mv2.jpg',
    alt: 'A wide view of delegates watching a panel discussion.',
    caption: 'Delegates watch a panel discussion at the New Zealand–India Business, Sport and Innovation Summit in Auckland.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_d7b673ebb06540f3a70235f6bbfbab5b~mv2.jpg',
    alt: 'Delegates chat in small groups at the summit.',
    caption: 'Delegates catch up between sessions at the Auckland summit.',
    fit: 'contain',
  },
  // 14 new photos added 23 Nov 2026 - centenary sporting ties celebration
  // Prepended to existing 27 photos, mapping by attachment order: 0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14
  {
    src: 'https://static.wixstatic.com/media/df219d_4879621bff76423189aad88ed1064a80~mv2.jpeg',
    alt: '“From Fern to Feather” commemorative plaque marking 100 years of sporting ties between India and New Zealand',
    caption: '“From Fern to Feather”: a commemorative plaque marking 100 years of sporting ties between India and New Zealand, designed by Tanmay Desai. Its inscription reads: “The fern lit the path for those travelling in the dark. The feather keeps a watchful eye on those far away from home.”',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_096314e3e7544678b9b16e9c8f3f2ec3~mv2.jpg',
    alt: 'Commemorative plaque being handed over on stage at the centenary reception',
    caption: 'A commemorative plaque is handed over on stage at the centenary reception.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_44f581e7b5484cb1aaeffc9c96a87a84~mv2.jpg',
    alt: 'INZBC Chair Bharat Chawla and CEO Sunil Kaushal with plaque designer Tanmay Desai presenting commemorative plaque to India head coach Gautam Gambhir',
    caption: 'INZBC Chair Bharat Chawla and CEO Sunil Kaushal, along with plaque designer Tanmay Desai, present a commemorative plaque to India head coach Gautam Gambhir, alongside Indian High Commissioner Muanpuii Saiawi.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_8df7fe81b7ff4ffca83d67f5c73e1e7f~mv2.jpg',
    alt: 'INZBC Chair Bharat Chawla and CEO Sunil Kaushal with plaque designer Tanmay Desai presenting plaque to BLACKCAPS head coach Rob Walter',
    caption: 'INZBC Chair Bharat Chawla and CEO Sunil Kaushal, along with plaque designer Tanmay Desai, present a commemorative plaque to BLACKCAPS head coach Rob Walter alongside Indian High Commissioner Muanpuii Saiawi.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_a4053489f72c45849ddefc8731b78e86~mv2.jpg',
    alt: 'India and New Zealand cricket teams on stage with Indian High Commissioner Muanpuii Saiawi at centenary reception',
    caption: 'The India and New Zealand cricket teams join Indian High Commissioner Muanpuii Saiawi on stage.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_f3603ea145c6467ba39732a1b5aa1601~mv2.jpg',
    alt: 'Indian High Commissioner Muanpuii Saiawi with Indian Defence Forces men\'s hockey team on stage',
    caption: 'Indian High Commissioner Muanpuii Saiawi joins the Indian Defence Forces men’s hockey team on stage.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_dcd530d5af1048afa3e7b6949cf0a6aa~mv2.jpg',
    alt: 'Indian Defence Forces men\'s hockey team at the centenary reception',
    caption: 'The Indian Defence Forces men’s hockey team at the centenary reception.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_744888604aae4c518d05cbd1e0a3447e~mv2.jpg',
    alt: 'INZBC board members with Indian High Commissioner Muanpuii Saiawi and the commemorative plaque',
    caption: 'INZBC board members with Indian High Commissioner Muanpuii Saiawi and the commemorative plaque.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_125e3b20b32a4da3812fd039f3b6b489~mv2.jpg',
    alt: 'INZBC board members with Indian High Commissioner Muanpuii Saiawi',
    caption: 'INZBC board members with Indian High Commissioner Muanpuii Saiawi.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_c4f53f2c9ca8496a9847d697e1b88a51~mv2.jpg',
    alt: 'INZBC board member Sakthi Ranganathan with Peter Miskimmin at the reception',
    caption: 'INZBC board member Sakthi Ranganathan with Peter Miskimmin at the reception.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_d3aac68f3be44aac98795d94f8e5a335~mv2.jpg',
    alt: 'Newstalk ZB sports host Jason Pine speaking with India captain Shubman Gill and BLACKCAPS Test captain Tom Latham',
    caption: 'Newstalk ZB sports host Jason Pine speaks with India captain Shubman Gill and BLACKCAPS Test captain Tom Latham.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_92d4b44434b04f64be6a8046f9902446~mv2.jpeg',
    alt: 'Plaque designer Tanmay Desai with Sport NZ\'s Jamie Tout and INZBC\'s Chair and Chief Executive',
    caption: 'Plaque designer Tanmay Desai with Sport NZ’s Jamie Tout and INZBC’s Chair and Chief Executive.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_10bd3fb9066c4bcb8f9e3ea2845a6ed9~mv2.jpg',
    alt: 'Jason Pine hosts a discussion with Peter Miskimmin and former rugby player Manu Albert',
    caption: 'Jason Pine hosts a discussion with Peter Miskimmin and former rugby player Manu Albert.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_162b0ec01a054a929855e653975b1a66~mv2.jpg',
    alt: 'INZBC board members visit the Wellington Phoenix High Performance Centre',
    caption: 'INZBC board members visit the Wellington Phoenix High Performance Centre.',
    fit: 'contain',
  },
  // ... keep existing code (original 27 photos starting with the Kotahitanga shirt photo) ...
  {
    src: 'https://static.wixstatic.com/media/df219d_a983173d04484d5299070e65e813ddd8~mv2.jpg',
    alt: 'Three professionals holding New Zealand sports jersey at INZBC event',
    caption: 'Artists Shiv Narandas and Jai Pancha presenting the new Kotahitanga shirt for the BlackCaps ODI series against India in NZ to the Indian Minister of State for Textiles Hon Pabitra Margherita',
    // Portrait (3000x4000): shown whole in the 3:2 box rather than cropped.
    fit: 'contain',
  },
  {
    src: '/events/modi-luxon-bilateral-meeting-2026.jpg',
    alt: 'Prime Ministers Narendra Modi and Christopher Luxon in a bilateral meeting',
    caption: 'Prime Ministers Narendra Modi and Christopher Luxon in a bilateral meeting, July 2026',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_79cb670cfbdc426f96ed8db527d8e0f1~mv2.jpeg',
    alt: 'Phil Mauger and Aadhav Arjuna hold up a BLACKCAPS shirt beside members of the Christchurch civic delegation in Chennai.',
    caption: 'Christchurch Mayor Phil Mauger presents a BLACKCAPS shirt to Tamil Nadu Sports Development Minister Aadhav Arjuna during the Christchurch City Council civic delegation’s visit to Chennai, Tamil Nadu, India.',
    fit: 'contain',
  },
  // Sunil, 3 Nov 2026: added as photo 3, caption his own.
  {
    src: '/events/santner-gill-odi-series-eden-park-2026.jpg',
    alt: 'BlackCaps captain Mitchell Santner and India captain Shubman Gill either side of the ODI series trophy on the Auckland waterfront, Sky Tower behind',
    caption: 'Mitchell Santner & Shubman Gill captains shoot images ahead of the ODI series starting tomorrow at Eden Park on 4 November 2026',
    // Portrait (1280x1600): shown whole in the 3:2 box rather than cropped.
    fit: 'contain',
  },
  // Sunil, 3 Nov 2026: photos 4 to 7, all under the one caption he gave.
  {
    src: '/events/gujarat-energy-roundtable-table-2-nov-2026.jpg',
    alt: 'Business leaders and the Gujarat energy delegation seated around a long boardroom table',
    caption: GUJARAT_ENERGY_ROUNDTABLE,
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_5c06deb017ea42899df0cc8e970ab623~mv2.jpeg',
    alt: 'Victoria Henstock speaks into a microphone beside Christchurch Mayor Phil Mauger.',
    caption: 'Christchurch Deputy Mayor Victoria Henstock addresses stakeholders at a civic reception in Chennai, Tamil Nadu, India.',
    fit: 'contain',
  },
  {
    src: '/events/gujarat-energy-roundtable-minister-address-2-nov-2026.jpg',
    alt: 'Gujarat Energy Minister Rushikesh Patel speaking at a lectern in front of the INZBC banner and the Indian and New Zealand flags',
    caption: GUJARAT_ENERGY_ROUNDTABLE,
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_007082c0532e4653879d285d7746caa6~mv2.jpeg',
    alt: 'S. Keerthana stands with members of the Christchurch civic delegation in Chennai.',
    caption: 'The Christchurch City Council civic delegation met with S. Keerthana, Tamil Nadu’s Minister for Industries, Investment Promotion and Commerce, during its visit to Chennai, India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_4f0392249fac4f759e007a9d5db9a50f~mv2.jpeg',
    alt: 'Phil Mauger points to Christchurch on a wooden wall map in Chennai.',
    caption: 'Christchurch Mayor Phil Mauger puts Christchurch on the map during the civic delegation’s visit to Chennai, India.',
    fit: 'contain',
  },
  {
    src: '/events/gujarat-energy-roundtable-delegation-2-nov-2026.jpg',
    alt: 'Eight people standing together beside the INZBC banner and a screen titled Business Leaders Roundtable',
    caption: GUJARAT_ENERGY_ROUNDTABLE,
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_878d78c9b39843bd8489fef96b983006~mv2.jpeg',
    alt: 'Ms. Geetha Rajan stands with members of the Christchurch civic delegation at the Greater Chennai Corporation offices.',
    caption: 'The Christchurch City Council civic delegation met with Ms. Geetha Rajan at the Greater Chennai Corporation offices in Chennai, India.',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_8998cbc9323e4d788e0f17e2b4df3bcd~mv2.jpeg',
    alt: 'Members of the Christchurch civic delegation pose for a group photo at IIT Madras.',
    caption: 'The Christchurch City Council civic delegation visited the Indian Institute of Technology Madras (IIT Madras) in Chennai, India.',
    fit: 'contain',
  },
  {
    src: '/events/gujarat-energy-roundtable-group-2-nov-2026.jpg',
    alt: 'Large group photo of roundtable attendees standing beside the boardroom table',
    caption: GUJARAT_ENERGY_ROUNDTABLE,
    fit: 'contain',
  },
  // Sunil, 21 Oct 2026: added as photo 3 (now 8), caption his own.
  {
    src: '/events/iyer-santner-t20-series-christchurch-2026.jpg',
    alt: 'India T20 captain Shreyas Iyer and BlackCaps captain Mitchell Santner either side of the T20I series trophy at a cricket ground',
    caption: 'Indian Cricket team T20 captain Shreyas Iyer (L) & BlackCaps captain Mitchell Santner (R) before the T20 series in Christchurch',
    // Portrait (1279x1600): shown whole in the 3:2 box rather than cropped.
    fit: 'contain',
  },
  // Sunil, 24 Oct 2026: added as photo 4 (now 9), caption his own with names spelt as elsewhere on
  // this site. Cropped from 2000x1500 to the group (1600x863) to cut the empty ceiling and
  // floor; shown whole, as with the other group photos.
  {
    src: '/events/inzbc-board-fta-entry-into-force-22-oct-2026.jpg',
    alt: 'INZBC board members in a group photo with Trade Minister Todd McClay, Indian High Commissioner Muanpuii Saiawi and Auckland Mayor Wayne Brown, in front of the New Zealand and Indian flags',
    caption: 'INZBC board members with Minister Hon Todd McClay, Indian High Commissioner Her Excellency Ms. Muanpuii Saiawi and Auckland Mayor Wayne Brown at the FTA entry into force event in Auckland, 22 October 2026',
    fit: 'contain',
  },
  // Sunil, 29 Oct 2026: supplied the image and caption over WhatsApp for the site.
  // Preserve the full group photo in the carousel without cropping participants.
  {
    src: '/events/inzbc-public-sector-dialogue-29-oct-2026.jpg',
    alt: 'Four officials posing together on stage between the Indian and New Zealand flags at the India New Zealand Public Sector Dialogue',
    caption: 'INZBC Board member Sakthi Ranganathan with Dr Amit Shukla, Joint Secretary(Cyber Diplomacy and E-Governance & Information Technology), Ministry of External Affairs; Indian High Commissioner H.E. Muanpuii Saiawi and INZBC CEO Sunil Kaushal at the recent India New Zealand Public Sector Dialogue',
    fit: 'contain',
  },
  // Supplied 21 Oct 2026 as photo 4 (now 11), caption as given.
  {
    src: '/events/inzbc-luxon-vicelich-20-oct-2026.jpg',
    alt: 'INZBC Chair and CEO Sunil Kaushal with Prime Minister Christopher Luxon and Carmen Vicelich',
    caption: 'INZBC Chair (L) & CEO Sunil Kaushal (R) with Prime Minister Rt Hon Christopher Luxon & former board member Carmen Vicelich, 20 October 2026',
    // Near-square (1600x1383): anchor the 3:2 crop to the top so all four heads stay in.
    position: '50% 0%',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_50a74d8e93b6440a88500da8eef1e143~mv2.jpg',
    alt: 'INZBC business leaders shaking hands at an official event',
    caption: 'NZ Minister Hon Mark Mitchell & Indian Minister of State for Textiles Hon Pabitra Margherita at INZBC event, October 2026',
    // Both people stand in the right half of this 4:3 frame (the INZBC banner fills the
    // left), so a centred crop in a narrower carousel box cut the man on the right in half.
    // Anchor the crop to the right edge instead.
    position: '100% 30%',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_5647342feafb44bbb29bc772daa41296~mv2.jpg',
    alt: 'Business professional speaking at podium during INZBC event',
    caption: 'INZBC Chair Bharat Chawla',
    // Portrait (3000x4000): shown whole in the 3:2 box rather than cropped.
    fit: 'contain',
  },
  // Replaced the old Summit 2018 archive set (17 Oct 2026, Sunil's instruction) — real recent
  // event photography instead. `position` biases the one-at-a-time carousel's crop toward
  // these people's heads rather than the room's object-fit: cover default centre crop, which
  // was cutting heads off when the carousel's box is wider than the photo.
  {
    src: '/events/fta-signing-document-exchange-27-apr-2026.jpg',
    alt: 'India’s Minister of Commerce and Industry Piyush Goyal and New Zealand’s Minister for Trade and Investment Todd McClay exchanging signed FTA documentation, 27 April 2026',
    caption: 'Ministers Piyush Goyal and Todd McClay exchange the signed FTA, 27 April 2026',
    position: '50% 15%',
  },
  {
    src: '/events/ihc-todd-mcclay.jpeg',
    alt: "New Zealand's Minister for Trade and Investment and India's High Commissioner exchanging ratifying documentation, with PM Christopher Luxon behind them",
    caption: 'Hon Todd McClay and Indian High Commissioner Her Excellency Ms. Muanpuii Saiawi exchanging the FTA ratifying documents, with PM Rt Hon Christopher Luxon, September 2026',
    // Near-square source (1065x1032) in a wide carousel box — bias top so cover doesn't
    // crop into the three people's heads (same fix as the carousel photos above).
    position: '50% 8%',
  },
  {
    src: '/events/ficci-mou-signing-pm-luxon-mission-2026.jpg',
    alt: 'INZBC and FICCI signing a memorandum of understanding, during the New Zealand Prime Minister’s mission to India',
    caption: 'INZBC and FICCI sign an MoU during the Prime Minister’s mission to India, March 2025',
  },
  {
    src: '/events/luxon-goyal-business-forum-2026.jpg',
    alt: 'New Zealand Prime Minister Christopher Luxon and India’s Minister of Commerce and Industry Piyush Goyal at the India–New Zealand Business Forum',
    caption: 'PM Christopher Luxon and Minister Piyush Goyal at the India–New Zealand Business Forum, Delhi March 2025',
  },
  {
    src: '/events/nz-india-business-delegation-delhi-2026.jpg',
    alt: 'New Zealand business delegation in Delhi, 2026',
    caption: 'New Zealand business delegation in Delhi, 2026',
  },
  {
    src: '/events/inzbc-from-agreement-to-business-panel-23-sep-2026.jpeg',
    alt: "A panel session at INZBC's 'From Agreement to Business' event, Auckland, 23 September 2026",
    caption: '‘From Agreement to Business’ panel, Auckland, 23 September 2026',
    position: '50% 20%',
  },
  // Three photos Sunil supplied 20 Oct 2026, cropped to 3:2 at 1600x1067 like the rest of
  // this set. Alt text describes only what's visible: no event name or date was supplied.
  // `fit: 'contain'` shows each one whole: the carousel box is near-square on desktop, so a
  // cover crop cut people at both sides (Sunil, 21 Oct 2026). A blurred copy fills the bars.
  {
    src: '/events/inzbc-group-photo-council-lunch.jpg',
    alt: 'INZBC members and guests in a group photo in front of the Indian and New Zealand flags',
    caption: 'INZBC members with Indian Minister of State for Textiles Hon Pabitra Margherita, October 2026',
    fit: 'contain',
  },
  {
    src: 'https://static.wixstatic.com/media/df219d_181dd30a32ae4babba147c9b90733229~mv2.jpg',
    alt: 'Speaker addressing audience at INZBC event with Indian flag',
    caption: 'Indian High Commissioner Her Excellency Ms. Muanpuii Saiawi addressing an INZBC audience from Textiles and Tourism, October 2026',
    // Portrait (3000x4000): shown whole in the 3:2 box rather than cropped.
    fit: 'contain',
  },
] as const;

/** One photo at a time, same height as the social-link column beside it. Auto-advances,
    but a manual scroll/swipe or the arrow buttons pause the auto-advance for a bit so it
    doesn't fight the person using it. */
function GalleryCarousel({
  photos,
}: {
  photos: readonly { src: string; alt: string; caption: string; position?: string; fit?: 'contain' }[];
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<ReturnType<typeof setTimeout>>();
  const [shown, setShown] = useState(0);

  const scrollToIndex = (index: number) => {
    const strip = stripRef.current;
    if (!strip) return;
    // Scroll the strip itself only — scrollIntoView() also walks up to the page's own
    // scroll container and was yanking the whole page down to this section on every
    // auto-advance tick while someone was mid-scroll past it.
    strip.scrollTo({ left: index * strip.clientWidth, behavior: 'smooth' });
  };

  const currentIndex = () => {
    const strip = stripRef.current;
    if (!strip) return 0;
    return Math.round(strip.scrollLeft / strip.clientWidth);
  };

  const pauseAutoAdvance = () => {
    window.clearTimeout(resumeRef.current);
    resumeRef.current = setTimeout(() => {
      resumeRef.current = undefined;
    }, 6000);
  };

  const goTo = (delta: 1 | -1) => {
    pauseAutoAdvance();
    scrollToIndex((currentIndex() + delta + photos.length) % photos.length);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (resumeRef.current) return;
      scrollToIndex((currentIndex() + 1) % photos.length);
    }, 4500);
    return () => clearInterval(id);
  }, [photos.length]);

  return (
    <>
      <div className="home-gallery__carousel">
        <div
          className="home-gallery__strip"
          role="list"
          aria-label="Event photos"
          // Focusable so a keyboard user can scroll the strip with the arrow keys (WCAG 2.1.1).
          tabIndex={0}
          ref={stripRef}
          onPointerDown={pauseAutoAdvance}
          onWheel={pauseAutoAdvance}
          onScroll={() => setShown(currentIndex())}
        >
          {photos.map((photo) => (
            <div
              className="home-gallery__photo"
              data-fit={photo.fit}
              role="listitem"
              key={photo.src}
            >
              {photo.fit === 'contain' ? (
                <Image src={photo.src} alt="" aria-hidden="true" loading="lazy" className="home-gallery__photo-fill" />
              ) : null}
              <Image
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={photo.position ? { objectPosition: photo.position } : undefined}
              />
            </div>
          ))}
        </div>
        <button
          type="button"
          aria-label="Previous photo"
          className="home-gallery__nav home-gallery__nav--prev"
          onClick={() => goTo(-1)}
        >
          <ChevronLeft aria-hidden="true" size={20} />
        </button>
        <button
          type="button"
          aria-label="Next photo"
          className="home-gallery__nav home-gallery__nav--next"
          onClick={() => goTo(1)}
        >
          <ChevronRight aria-hidden="true" size={20} />
        </button>
      </div>
      {/* Follows whichever photo is in view. Not aria-live: it changes every 4.5s on its own,
          and each photo's alt text already describes it. */}
      <p className="home-gallery__caption">
        <span>{photos[shown]?.caption}</span>
        <span className="home-gallery__caption-count">
          {shown + 1} / {photos.length}
        </span>
      </p>
    </>
  );
}

// BUSINESS_PARTNERS, INDIA_NETWORK and PUBLIC_SECTOR_NETWORK now live in content.ts, shared
// with the /partners page (bodies.tsx PartnersBody) so the two can't drift apart again.

function Action({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'outline-dark' | 'outline-light' | 'text';
  className?: string;
}) {
  const classes = `home-action home-action--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {variant === 'text' ? (
        <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
      ) : (
        <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
      )}
    </>
  );

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    );
  }

  const isWebLink = href.startsWith('http');
  return (
    <a
      href={href}
      className={classes}
      {...(isWebLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
    </a>
  );
}

function HomeBlock({
  children,
  className = '',
  effect = 'rise',
  delay = 0,
  tilt = false,
  spotlight = false,
}: {
  children: React.ReactNode;
  className?: string;
  effect?: 'rise' | 'left' | 'right' | 'fold' | 'scale' | 'flip' | 'benefit' | 'none';
  delay?: number;
  tilt?: boolean;
  spotlight?: boolean;
}) {
  const style = { '--reel-delay': `${delay}ms` } as React.CSSProperties;
  return (
    <div
      className={`home-reel-block ${className}`.trim()}
      data-reel={effect === 'none' ? undefined : effect}
      data-reel-tilt={tilt ? 'true' : undefined}
      data-reel-spotlight={spotlight ? 'true' : undefined}
      style={style}
    >
      {children}
    </div>
  );
}

function ReelSignal({
  words,
  tone = 'light',
}: {
  words: readonly string[];
  tone?: 'light' | 'dark';
}) {
  const repeatedWords = [...words, ...words];
  return (
    <div className={`home-reel-signal home-reel-signal--${tone}`} aria-hidden="true">
      <div className="home-reel-signal__track">
        {repeatedWords.map((word, index) => (
          <React.Fragment key={`${word}-${index}`}>
            <span>{word}</span>
            <i />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function CurvedCorridorText() {
  const pathId = React.useId();
  const words = 'NEW ZEALAND  •  INDIA  •  ACCESS  •  INTELLIGENCE  •  INFLUENCE  •  ';
  return (
    <div className="home-curved-corridor" aria-hidden="true">
      <svg viewBox="0 0 1440 180" focusable="false">
        <defs>
          <path id={pathId} d="M-120 42 Q720 220 1560 42" fill="none" />
        </defs>
        <text>
          <textPath href={`#${pathId}`}>{words.repeat(3)}</textPath>
        </text>
      </svg>
    </div>
  );
}

function useEffectsReel(rootRef: React.RefObject<HTMLDivElement>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reelItems = Array.from(root.querySelectorAll<HTMLElement>('[data-reel]'));
    const aboveFoldItems: HTMLElement[] = [];

    reelItems.forEach((element) => {
      element.dataset.reelReady = 'true';
      const alreadyVisible = element.getBoundingClientRect().top < window.innerHeight * 0.92;
      if (motionQuery.matches) element.dataset.reelVisible = 'true';
      else if (alreadyVisible) aboveFoldItems.push(element);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reelVisible = 'true';
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.08 },
    );

    if (!motionQuery.matches) {
      reelItems.forEach((element) => {
        if (!aboveFoldItems.includes(element)) observer.observe(element);
      });
    }

    let revealFrame = 0;
    if (aboveFoldItems.length) {
      revealFrame = window.requestAnimationFrame(() => {
        revealFrame = window.requestAnimationFrame(() => {
          aboveFoldItems.forEach((element) => {
            element.dataset.reelVisible = 'true';
          });
        });
      });
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const tiltItems = Array.from(root.querySelectorAll<HTMLElement>('[data-reel-tilt]'));
    const spotlightItems = Array.from(root.querySelectorAll<HTMLElement>('[data-reel-spotlight]'));
    const magnetItems = Array.from(root.querySelectorAll<HTMLElement>('.home-action'));
    const tiltCleanups: Array<() => void> = [];
    const spotlightCleanups: Array<() => void> = [];
    const magnetCleanups: Array<() => void> = [];

    const interactionsAvailable = () => !motionQuery.matches && finePointer.matches;

    if (tiltItems.length || spotlightItems.length || magnetItems.length) {
      tiltItems.forEach((element) => {
        let bounds: DOMRect | null = null;
        let frameId = 0;
        let pointerX = 0;
        let pointerY = 0;

        const paintTilt = () => {
          frameId = 0;
          if (!bounds || !interactionsAvailable()) return;
          const x = (pointerX - bounds.left) / Math.max(1, bounds.width) - 0.5;
          const y = (pointerY - bounds.top) / Math.max(1, bounds.height) - 0.5;
          const rotateX = y * -7;
          const rotateY = x * 8;
          element.style.transform = `perspective(1100px) translate3d(0, -4px, 0) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        };
        const onPointerEnter = () => {
          if (!interactionsAvailable()) return;
          bounds = element.getBoundingClientRect();
        };
        const onPointerMove = (event: PointerEvent) => {
          if (!interactionsAvailable()) return;
          if (!bounds) bounds = element.getBoundingClientRect();
          pointerX = event.clientX;
          pointerY = event.clientY;
          if (!frameId) frameId = window.requestAnimationFrame(paintTilt);
        };
        const onPointerLeave = () => {
          bounds = null;
          if (frameId) window.cancelAnimationFrame(frameId);
          frameId = 0;
          element.style.transform = '';
        };
        element.addEventListener('pointerenter', onPointerEnter);
        element.addEventListener('pointermove', onPointerMove, { passive: true });
        element.addEventListener('pointerleave', onPointerLeave);
        tiltCleanups.push(() => {
          element.removeEventListener('pointerenter', onPointerEnter);
          element.removeEventListener('pointermove', onPointerMove);
          element.removeEventListener('pointerleave', onPointerLeave);
          if (frameId) window.cancelAnimationFrame(frameId);
          element.style.transform = '';
        });
      });

      spotlightItems.forEach((element) => {
        let frameId = 0;
        let bounds: DOMRect | null = null;
        let pointerX = 0;
        let pointerY = 0;
        const paint = () => {
          frameId = 0;
          if (!bounds || !interactionsAvailable()) return;
          element.style.setProperty('--spotlight-x', `${pointerX - bounds.left}px`);
          element.style.setProperty('--spotlight-y', `${pointerY - bounds.top}px`);
        };
        const onPointerEnter = () => {
          if (!interactionsAvailable()) return;
          bounds = element.getBoundingClientRect();
        };
        const onPointerMove = (event: PointerEvent) => {
          if (!interactionsAvailable()) return;
          if (!bounds) bounds = element.getBoundingClientRect();
          pointerX = event.clientX;
          pointerY = event.clientY;
          if (!frameId) frameId = requestAnimationFrame(paint);
        };
        const onPointerLeave = () => {
          bounds = null;
          element.style.removeProperty('--spotlight-x');
          element.style.removeProperty('--spotlight-y');
        };
        element.addEventListener('pointerenter', onPointerEnter);
        element.addEventListener('pointermove', onPointerMove, { passive: true });
        element.addEventListener('pointerleave', onPointerLeave);
        spotlightCleanups.push(() => {
          element.removeEventListener('pointerenter', onPointerEnter);
          element.removeEventListener('pointermove', onPointerMove);
          element.removeEventListener('pointerleave', onPointerLeave);
          if (frameId) cancelAnimationFrame(frameId);
          element.style.removeProperty('--spotlight-x');
          element.style.removeProperty('--spotlight-y');
        });
      });

      magnetItems.forEach((element) => {
        let frameId = 0;
        let bounds: DOMRect | null = null;
        let pointerX = 0;
        let pointerY = 0;
        const paint = () => {
          frameId = 0;
          if (!bounds || !interactionsAvailable()) return;
          const x = ((pointerX - bounds.left) / Math.max(1, bounds.width) - 0.5) * 10;
          const y = ((pointerY - bounds.top) / Math.max(1, bounds.height) - 0.5) * 7;
          element.style.setProperty('--magnet-x', `${x.toFixed(2)}px`);
          element.style.setProperty('--magnet-y', `${y.toFixed(2)}px`);
        };
        const onPointerEnter = () => {
          if (!interactionsAvailable()) return;
          bounds = element.getBoundingClientRect();
        };
        const onPointerMove = (event: PointerEvent) => {
          if (!interactionsAvailable()) return;
          if (!bounds) bounds = element.getBoundingClientRect();
          pointerX = event.clientX;
          pointerY = event.clientY;
          if (!frameId) frameId = requestAnimationFrame(paint);
        };
        const reset = () => {
          bounds = null;
          element.style.removeProperty('--magnet-x');
          element.style.removeProperty('--magnet-y');
        };
        element.addEventListener('pointerenter', onPointerEnter);
        element.addEventListener('pointermove', onPointerMove, { passive: true });
        element.addEventListener('pointerleave', reset);
        magnetCleanups.push(() => {
          element.removeEventListener('pointerenter', onPointerEnter);
          element.removeEventListener('pointermove', onPointerMove);
          element.removeEventListener('pointerleave', reset);
          if (frameId) cancelAnimationFrame(frameId);
          reset();
        });
      });
    }

    const resetInteractionStyles = () => {
      tiltItems.forEach((element) => {
        element.style.transform = '';
      });
      spotlightItems.forEach((element) => {
        element.style.removeProperty('--spotlight-x');
        element.style.removeProperty('--spotlight-y');
      });
      magnetItems.forEach((element) => {
        element.style.removeProperty('--magnet-x');
        element.style.removeProperty('--magnet-y');
      });
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        observer.disconnect();
        reelItems.forEach((element) => {
          element.dataset.reelVisible = 'true';
        });
        resetInteractionStyles();
        return;
      }

      // Never hide content that was already revealed while motion was reduced.
      // Re-observe only genuinely pending items so a live preference change works
      // in either direction without replaying the reel.
      reelItems.forEach((element) => {
        if (element.dataset.reelVisible !== 'true') observer.observe(element);
      });
    };

    const onPointerCapabilityChange = () => {
      if (!interactionsAvailable()) resetInteractionStyles();
    };
    motionQuery.addEventListener('change', onMotionChange);
    finePointer.addEventListener('change', onPointerCapabilityChange);

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      const reelItem = target?.closest<HTMLElement>('[data-reel]');
      if (reelItem && root.contains(reelItem)) reelItem.dataset.reelVisible = 'true';
    };
    root.addEventListener('focusin', onFocusIn);

    return () => {
      observer.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
      finePointer.removeEventListener('change', onPointerCapabilityChange);
      root.removeEventListener('focusin', onFocusIn);
      if (revealFrame) window.cancelAnimationFrame(revealFrame);
      tiltCleanups.forEach((cleanup) => cleanup());
      spotlightCleanups.forEach((cleanup) => cleanup());
      magnetCleanups.forEach((cleanup) => cleanup());
    };
  }, [rootRef]);
}

function EventsGallery() {
  const photoClasses = [
    'home-events__photo--main',
    'home-events__photo--small-one',
    'home-events__photo--small-two',
  ] as const;

  return (
    <figure className="home-events__gallery">
      {EVENT_PHOTOS.map((photo, index) => (
        <div
          key={photo.src}
          className={`home-events__photo ${photoClasses[index]}`}
        >
          <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" />
        </div>
      ))}
      <figcaption className="home-events__gallery-caption">
        Indian Prime Minister Narendra Modi&rsquo;s official visit / Auckland / 10&ndash;11 July 2026
      </figcaption>
    </figure>
  );
}

const CONVERSION_ROUTE_TRUNK = 'M600 0 C600 36 600 54 600 72';
const CONVERSION_ROUTE_LEFT = 'M600 72 C600 112 300 98 300 160';
const CONVERSION_ROUTE_RIGHT = 'M600 72 C600 112 900 98 900 160';
const CONVERSION_ROUTE_MOBILE = 'M600 0 C600 48 600 108 600 160';

function ConversionRoute() {
  const routeRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: routeRef,
    offset: ['start 90%', 'end 42%'],
  });
  const trunkLength = useTransform(scrollYProgress, [0.04, 0.42], [0, 1], {
    clamp: true,
  });
  const branchLength = useTransform(scrollYProgress, [0.3, 0.86], [0, 1], {
    clamp: true,
  });
  const routeOpacity = useTransform(scrollYProgress, [0.02, 0.2], [0.2, 1], {
    clamp: true,
  });
  const nodeOpacity = useTransform(scrollYProgress, [0.72, 0.9], [0, 1], {
    clamp: true,
  });
  const nodeTransform = useTransform(
    scrollYProgress,
    [0.72, 0.92],
    [
      'translate3d(0, 0, 0) scale(0.72)',
      'translate3d(0, 0, 0) scale(1)',
    ],
    { clamp: true },
  );
  const trunkStyle = shouldReduceMotion
    ? { opacity: 1, pathLength: 1 }
    : { opacity: routeOpacity, pathLength: trunkLength };
  const branchStyle = shouldReduceMotion
    ? { opacity: 1, pathLength: 1 }
    : { opacity: routeOpacity, pathLength: branchLength };
  const nodeStyle = shouldReduceMotion
    ? { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
    : { opacity: nodeOpacity, transform: nodeTransform };

  return (
    <div ref={routeRef} className="home-conversion-route" aria-hidden="true">
      <svg viewBox="0 0 1200 160" preserveAspectRatio="none" focusable="false">
        <g className="home-conversion-route__desktop">
          <path className="home-conversion-route__track" d={CONVERSION_ROUTE_TRUNK} />
          <path className="home-conversion-route__track" d={CONVERSION_ROUTE_LEFT} />
          <path className="home-conversion-route__track" d={CONVERSION_ROUTE_RIGHT} />
          <motion.path
            className="home-conversion-route__active"
            d={CONVERSION_ROUTE_TRUNK}
            style={trunkStyle}
          />
          <motion.path
            className="home-conversion-route__active"
            d={CONVERSION_ROUTE_LEFT}
            style={branchStyle}
          />
          <motion.path
            className="home-conversion-route__active"
            d={CONVERSION_ROUTE_RIGHT}
            style={branchStyle}
          />
        </g>
        <g className="home-conversion-route__mobile">
          <path className="home-conversion-route__track" d={CONVERSION_ROUTE_MOBILE} />
          <motion.path
            className="home-conversion-route__active"
            d={CONVERSION_ROUTE_MOBILE}
            style={branchStyle}
          />
        </g>
      </svg>
      <motion.span
        className="home-conversion-route__node home-conversion-route__node--left"
        style={nodeStyle}
      />
      <motion.span
        className="home-conversion-route__node home-conversion-route__node--right"
        style={nodeStyle}
      />
      <motion.span
        className="home-conversion-route__node home-conversion-route__node--mobile"
        style={nodeStyle}
      />
    </div>
  );
}

function openContactMailtoDraft(data: FormData) {
  const name = String(data.get('name') ?? '').trim();
  const email = String(data.get('email') ?? '').trim();
  const organisation = String(data.get('organisation') ?? '').trim();
  const message = String(data.get('message') ?? '').trim();
  const recipient = LINKS.email.replace(/^mailto:/, '');
  const subject = organisation ? `INZBC enquiry from ${organisation}` : 'INZBC website enquiry';
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    organisation ? `Organisation: ${organisation}` : '',
    '',
    message,
  ]
    .filter((line, index) => line || index === 3)
    .join('\n');

  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Home's quick-contact card. Submits to `/api/site-forms` (#45's webhook contract) via
 * src/lib/siteForms.ts, same pattern as Connect's ContactForm (src/components/inzbc/bodies.tsx)
 * — falls back to the previous mailto draft when the platform isn't reachable yet (needs the
 * platform API and its database hosted, decision 3 in inzbc's decisions-needed.md, not just
 * #99's free-tier FTA-only deploy) or the request fails outright. Visible copy stays the honest
 * mailto-opening line until that lands (caught in review, 25 Oct 2026).
 */
function HomeContactForm() {
  const [status, setStatus] = useState<SiteFormStatus>('idle');

  if (status === 'sent') {
    return (
      <div
        className="home-conversion-card home-conversion-card--contact"
        data-reel="rise"
        style={{ '--reel-delay': '190ms' } as React.CSSProperties}
      >
        <p role="status" className="home-contact-form__footer">
          Message sent. The Secretariat will be in touch.
        </p>
      </div>
    );
  }

  return (
    <div
      className="home-conversion-card home-conversion-card--contact"
      data-reel="rise"
      style={{ '--reel-delay': '190ms' } as React.CSSProperties}
    >
      <div className="home-contact-intro">
        <span className="home-card-kicker">Contact</span>
        <h3>Speak with the Secretariat</h3>
        <p>
          Sunil Kaushal<br />
          <a href={LINKS.email} className="home-focus-light">
            Comms@inzbc.org
          </a>
        </p>
      </div>
      <form
        className="home-contact-form"
        aria-labelledby="home-contact-form-title"
        aria-describedby="home-contact-form-status"
        onSubmit={async (event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const name = String(data.get('name') ?? '').trim();
          const email = String(data.get('email') ?? '').trim();
          const organisation = String(data.get('organisation') ?? '').trim();
          const message = String(data.get('message') ?? '').trim();
          setStatus('submitting');
          const result = await submitSiteForm(
            {
              form_type: 'general_enquiry',
              page_slug: window.location.pathname,
              contact_name: name,
              contact_email: email,
              organisation,
              message,
            },
            () => openContactMailtoDraft(data),
          );
          setStatus(result);
        }}
      >
        <div className="home-contact-form__head">
          <h4 id="home-contact-form-title">Send an enquiry</h4>
          <span>Email draft</span>
        </div>
        <div className="home-contact-form__grid">
          <label>
            <span>Name</span>
            <input type="text" name="name" autoComplete="name" maxLength={80} placeholder="Your name" required />
          </label>
          <label>
            <span>Work email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              placeholder="you@company.com"
              required
            />
          </label>
          <label className="home-contact-form__wide">
            <span>Organisation</span>
            <input
              type="text"
              name="organisation"
              autoComplete="organization"
              maxLength={120}
              placeholder="Company or organisation"
            />
          </label>
          <label className="home-contact-form__wide">
            <span>How can we help?</span>
            <textarea
              name="message"
              rows={4}
              maxLength={600}
              placeholder="Tell us what you are working on"
              required
            />
          </label>
        </div>
        <div className="home-contact-form__footer">
          <button type="submit" disabled={status === 'submitting'} aria-describedby="home-contact-form-status">
            {status === 'submitting' ? 'Sending…' : 'Prepare email'}
            <ArrowRight aria-hidden="true" size={17} />
          </button>
          <p id="home-contact-form-status">
            {status === 'fallback'
              ? "We couldn't submit this directly — opening your email app instead."
              : 'Opens your email app with these details ready to review and send.'}
          </p>
        </div>
      </form>
    </div>
  );
}

/** Home's own version of motion.tsx's NavDropdown — same behaviour (hover/click-open caret,
    Esc and focus-out close, label itself still links to the parent page), rebuilt in Home's
    own CSS classes since HomePage.css isn't shared outside Home (see Footer.tsx's comment for
    why). Currently only Events > Events/News uses this. */
function HomeNavDropdown({ item }: { item: (typeof NAV)[number] }) {
  const [open, setOpen] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);
  const caretRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      caretRef.current?.focus();
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!groupRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
    };
    const node = groupRef.current;
    window.addEventListener('keydown', onKeyDown);
    node?.addEventListener('focusout', onFocusOut);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      node?.removeEventListener('focusout', onFocusOut);
    };
  }, [open]);

  return (
    <div
      ref={groupRef}
      className="home-nav__item"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link to={item.href} className="home-nav__link home-focus-light">
        {item.label}
      </Link>
      <button
        ref={caretRef}
        type="button"
        aria-expanded={open}
        aria-controls="home-nav-events-dropdown"
        aria-label={`${item.label} menu`}
        onClick={() => setOpen((v) => !v)}
        className="home-nav__caret home-focus-light"
      >
        <ChevronDown aria-hidden="true" size={14} className={open ? 'is-open' : ''} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id="home-nav-events-dropdown"
            className="home-nav__dropdown"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {item.children?.map((child) => (
              <Link key={child.href} to={child.href} onClick={() => setOpen(false)} className="home-focus-light">
                {child.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion() === true;

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menuOpen) return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="home-header">
      <div className="home-header__bar">
        <span className="home-header__progress" aria-hidden="true" />
        <Link to="/" className="home-logo-link home-focus-light" aria-label="INZBC home">
          <Image src={ART.logo} width="400" height="114" alt="India New Zealand Business Council" className="home-logo" />
        </Link>

        <nav className="home-nav" aria-label="Primary navigation">
          {NAV.map((item) =>
            item.children ? (
              <HomeNavDropdown key={item.href} item={item} />
            ) : (
              <Link key={item.href} to={item.href} className="home-nav__link home-focus-light">
                {item.label}
              </Link>
            )
          )}
        </nav>

        <a
          href={LINKS.join}
          target="_blank"
          rel="noopener noreferrer"
          className="home-header__join home-focus-light"
        >
          Join INZBC
          <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.8} />
        </a>

        <div className="home-mobile-menu">
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="home-mobile-navigation"
            onClick={() => setMenuOpen((current) => !current)}
            className="home-mobile-menu__trigger home-focus-light"
          >
            <span>Menu</span>
            {menuOpen ? (
              <X aria-hidden="true" size={20} />
            ) : (
              <Menu aria-hidden="true" size={20} />
            )}
          </button>
          <AnimatePresence initial={false}>
            {menuOpen ? (
              <motion.div
                id="home-mobile-navigation"
                className="home-mobile-menu__panel"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translate3d(0, -8px, 0) scale(0.975)' }
                }
                animate={{ opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, transform: 'translate3d(0, -6px, 0) scale(0.985)' }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.16, ease: [0.23, 1, 0.32, 1] }
                    : { type: 'spring', duration: 0.24, bounce: 0 }
                }
              >
                <nav aria-label="Mobile navigation">
                  {NAV.map((item, index) => (
                    <React.Fragment key={item.href}>
                      <Link
                        to={item.href}
                        onClick={closeMenu}
                        className="home-mobile-menu__link home-focus-light"
                      >
                        <span aria-hidden="true">0{index + 1}</span>
                        {item.label}
                        <ArrowRight aria-hidden="true" size={18} strokeWidth={1.8} />
                      </Link>
                      {item.children
                        ? item.children
                            .filter((child) => child.href !== item.href)
                            .map((child) => (
                              <Link
                                key={child.href}
                                to={child.href}
                                onClick={closeMenu}
                                className="home-mobile-menu__link home-mobile-menu__link--sub home-focus-light"
                              >
                                <span aria-hidden="true" />
                                {child.label}
                                <ArrowRight aria-hidden="true" size={16} strokeWidth={1.8} />
                              </Link>
                            ))
                        : null}
                    </React.Fragment>
                  ))}
                </nav>
                <a
                  href={LINKS.join}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="home-mobile-menu__cta home-focus-light"
                >
                  Join INZBC
                  <ArrowUpRight aria-hidden="true" size={18} />
                </a>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

/** One card in the Home "Latest news" section - same real-button-opens-a-dialog pattern as
    bodies.tsx's NewsBody, built in Home's own CSS classes instead of Tailwind so it sits
    inside the rest of this page's rhythm. */
function LatestNewsCard({
  post,
  index,
  onOpen,
}: {
  post: (typeof NEWS_POSTS)[number];
  index: number;
  onOpen: (post: (typeof NEWS_POSTS)[number], trigger: HTMLButtonElement) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);

  // Resolve image URL: use absolute URLs directly, prefix /blog/ only for relative filenames
  const resolveImageUrl = (cover: string) => {
    if (cover.startsWith('http://') || cover.startsWith('https://')) {
      return cover;
    }
    return `/blog/${cover}`;
  };

  // If article has a dedicated path, link to it; otherwise open dialog
  if (post.path) {
    return (
      <HomeBlock
        className="home-latest-news__card-wrap"
        effect="fold"
        delay={index * 90}
      >
        <Link
          to={post.path}
          className="home-latest-news__card home-focus-dark"
        >
          {post.cover ? (
            <Image src={resolveImageUrl(post.cover)} alt={post.alt} loading="lazy" style={{ objectFit: post.coverFit }} />
          ) : (
            <span className="home-latest-news__card-placeholder" aria-hidden="true" />
          )}
          <div className="home-latest-news__card-copy">
            <span className="home-card-kicker">{post.date}</span>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </div>
        </Link>
      </HomeBlock>
    );
  }

  return (
    <HomeBlock
      className="home-latest-news__card-wrap"
      effect="fold"
      delay={index * 90}
    >
      <button
        ref={ref}
        type="button"
        onClick={() => ref.current && onOpen(post, ref.current)}
        className="home-latest-news__card home-focus-dark"
      >
        {post.cover ? (
          <Image src={resolveImageUrl(post.cover)} alt={post.alt} loading="lazy" style={{ objectFit: post.coverFit }} />
        ) : (
          <span className="home-latest-news__card-placeholder" aria-hidden="true" />
        )}
        <div className="home-latest-news__card-copy">
          <span className="home-card-kicker">{post.date}</span>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
        </div>
      </button>
    </HomeBlock>
  );
}

/** The featured Annual Address article and two other posts, with a link to the full News page. Sits after the
    Publications/Intelligence section and before Partners - after the FTA and stats area,
    before the final call-to-action section, per the brief. */
function LatestNews() {
  const { active, open, close } = useNewsDialog();
  const annualAddress = NEWS_POSTS.find((post) => post.slug === 'inzbc-annual-address-2026-nz-india-fta');
  const otherPosts = NEWS_POSTS.filter((post) => post !== annualAddress).slice(0, annualAddress ? 2 : 3);
  const latest = annualAddress ? [annualAddress, ...otherPosts] : otherPosts;

  return (
    <section className="home-latest-news home-section" aria-labelledby="latest-news-title">
      <div className="home-shell">
        <HomeBlock className="home-section-head" effect="none">
          <div>
            <KineticHeading id="latest-news-title" className="home-heading" lines={['Latest', 'news.']} />
          </div>
          <Action href="/news" variant="outline-dark">
            Read more news
          </Action>
        </HomeBlock>

        <div className="home-latest-news__grid">
          {latest.map((post, index) => (
            <LatestNewsCard key={post.slug} post={post} index={index} onOpen={open} />
          ))}
        </div>
      </div>

      <NewsArticleDialog post={active?.post ?? null} triggerEl={active?.trigger ?? null} onClose={close} />
    </section>
  );
}

function Hero() {
  return (
    <section className="home-hero" aria-labelledby="home-hero-title">
      <div className="home-shell home-hero__layout">
        <div className="home-hero__copy">
          <div className="home-hero__status">
            <span className="home-hero__status-dot" aria-hidden="true" />
            FTA signed 27 April 2026
            <span aria-hidden="true">/</span>
            In force since 20 October 2026
          </div>
          <KineticHeading
            as="h1"
            id="home-hero-title"
            className="home-display home-hero__title"
            lines={["New Zealand's gateway", 'to the India opportunity.']}
          />
          <p className="home-hero__lede">
            INZBC connects exporters, investors, institutions and government across the
            NZ-India trade relationship, with the intelligence and access to move from interest
            to action.
          </p>
          <div className="home-hero__actions">
            <Action href="/fta">Explore the FTA</Action>
            <Action href={LINKS.join} variant="outline-light">
              Join the council
            </Action>
          </div>
        </div>

        <div className="home-hero__visual">
          <div className="home-hero__image-wrap">
            {/* Replaces the old dinner-table shot with the bilateral meeting photo (Sunil's
                Drive upload, "CL NM 3.png", 13 Oct 2026) - both PMs seated together, flags
                behind them. The source is landscape (2730x1820) against this box's portrait
                aspect-ratio (0.78), so object-position is overridden per-image here rather
                than changing the box for every hero photo - 44% keeps both faces inside the
                crop; dead-center or the old 62% cut one of them out entirely. */}
            <Image
              src="/events/modi-luxon-bilateral-meeting-2026.jpg"
              alt="Prime Minister Narendra Modi and Prime Minister Christopher Luxon in a bilateral meeting, seated beside the Indian and New Zealand flags"
              width="2730"
              height="1820"
              loading="eager"
              fetchPriority="high"
              className="home-hero__image"
              style={{ objectPosition: '44% center' }}
            />
            <div className="home-hero__image-shade" aria-hidden="true" />
          </div>
          <div className="home-hero__caption">
            <span>Auckland / July 2026</span>
            <span>Historic official visit</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useEffectsReel(pageRef);

  return (
    <ClickSpark>
      <link rel="canonical" href="https://www.inzbc.org" />
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: 'INZBC Annual Address 2026 Highlights | India New Zealand Business Council',
          description: 'Watch highlights from the INZBC Annual Address 2026, held at AUT Auckland on 4 December, featuring business leaders, diplomatic representatives and industry experts.',
          thumbnailUrl: 'https://static.wixstatic.com/media/df219d_bd6f4d19a7ad4c338e68523b70541f2e~mv2.jpg',
          uploadDate: '2026-12-06',
          duration: 'PT1M36S',
          contentUrl: 'https://video.wixstatic.com/video/df219d_1467e72d49ce42aa8d4b19c8f86e08a1/file',
          inLanguage: 'en-NZ',
          publisher: {
            '@type': 'Organization',
            name: 'India New Zealand Business Council',
            url: 'https://www.inzbc.org/',
          },
        })}
      </script>
      <div ref={pageRef} className="home-page">
        <EffectsWorld />
      <a href="#main-content" className="home-skip-link">
        Skip to main content
      </a>
      <HomeHeader />

      <main id="main-content" tabIndex={-1}>
        <Hero />

        <section className="home-proof" aria-label="INZBC at a glance">
          <div className="home-shell home-proof__grid">
            <div
              className="home-proof__item"
              data-reel="rise"
              style={{ '--reel-delay': '0ms' } as React.CSSProperties}
            >
              <p>Established</p>
              <strong>1988</strong>
            </div>
            <div
              className="home-proof__item"
              data-reel="rise"
              style={{ '--reel-delay': '80ms' } as React.CSSProperties}
            >
              <p>Recognised by</p>
              <strong>New Zealand and India</strong>
            </div>
            <div
              className="home-proof__item"
              data-reel="rise"
              style={{ '--reel-delay': '160ms' } as React.CSSProperties}
            >
              <p>Member network</p>
              <strong>2000+ touch points</strong>
            </div>
          </div>
        </section>

        <TradeThread
          headingId="fta-title"
          title="A signed agreement. A new field of possibility."
          summary={
            <p>
              Signed in New Delhi and ratified by both countries, the agreement eliminates
              or reduces tariffs across 95% of New Zealand&rsquo;s current export trade with
              India. 57% has been duty-free since 20 October 2026, when it entered into
              force.
            </p>
          }
          status={{
            label: 'Current status',
            value: 'In force since 20 October 2026',
            note: 'Signed 27 April 2026. Ratified 21 September 2026.',
          }}
          stats={HOME_STATS}
          action={<Action href="/fta">Understand the agreement</Action>}
          portal={{
            imageSrc: '/effects/otago-harbour-makalu.webp',
            imagePosition: 'center 58%',
            imageWidth: 1280,
            imageHeight: 853,
            destinationImageSrc: '/effects/ladakh-india-suketdedhia.webp',
            destinationImagePosition: 'center 48%',
            destinationImageWidth: 1200,
            destinationImageHeight: 800,
            originLabel: 'New Zealand',
            destinationLabel: 'India',
          }}
          source={
            <>
              Sources:{' '}
              <a
                href="https://www.mfat.govt.nz/assets/Trade-agreements/NZ-India-FTA/NZ-India-FTA-National-Interest-Analysis-NIA.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="home-focus-light"
              >
                MFAT National Interest Analysis
              </a>{' '}
              and{' '}
              <a
                href="https://bills.parliament.nz/v/6/94E55470-B881-4492-302A-08DED017BCBD"
                target="_blank"
                rel="noopener noreferrer"
                className="home-focus-light"
              >
                New Zealand Parliament
              </a>
              .
            </>
          }
        />

        <section className="home-intro home-section">
          <div className="home-shell home-intro__layout">
            <HomeBlock effect="none">
              <KineticHeading
                className="home-heading home-intro__title"
                lines={[
                  'The relationship is moving.',
                  'Be in the room where it becomes practical.',
                ]}
              />
              {/* This column had nothing below a two-line heading - a lot of flat white
                  space once the heading wrapped. A real photo of the Council's own CEO,
                  already used elsewhere on the site, fills it and backs up the "Meet the
                  executive council" action in the copy column alongside it. */}
              <HomeBlock className="home-intro__photo" effect="scale" delay={80}>
                <Image
                  src="/events/sunil-kaushal-todd-mclay-gift-presentation.jpg"
                  alt="INZBC Chief Executive Sunil Kaushal presenting a gift to New Zealand's Minister for Trade and Investment"
                  width={1600}
                  height={800}
                  loading="lazy"
                  className="home-intro__photo-img"
                />
              </HomeBlock>
            </HomeBlock>
            <HomeBlock className="home-intro__copy" effect="right" delay={140}>
              <p className="home-lede-dark">
                New Zealand&rsquo;s leading India trade and FTA platform, connecting business,
                government and investors since 1988.
              </p>
              <p>
                Members gain trade intelligence, policy access and the business networks to
                engage with confidence across both countries.
              </p>
              <Action href="/executive-council" variant="text">
                Meet the executive council
              </Action>
            </HomeBlock>
          </div>
          <div className="home-shell home-capabilities">
            {[
              ['Advocate', 'Trade policy and market access'],
              ['Interpret', 'Market intelligence and FTA insight'],
              ['Connect', 'Businesses across both countries'],
            ].map(([title, body], index) => (
              <HomeBlock
                key={title}
                className="home-capability"
                effect="fold"
                delay={index * 90}
              >
                <h3>{title}</h3>
                <p>{body}</p>
              </HomeBlock>
            ))}
          </div>
        </section>

        <section className="home-gallery home-section" aria-labelledby="gallery-title">
          <div className="home-shell home-gallery__layout">
            {/* Its own full-width grid row, so the photo and the social cards both start
                below it and line up top and bottom. */}
            <h2 id="gallery-title" className="home-gallery__title">
              INZBC in the room
            </h2>

            {/* Featured video carousel: three slides */}
            <div className="home-gallery__featured-video">
              <VideoCarousel />
            </div>

            <div className="home-gallery__strip-wrap">
              <GalleryCarousel photos={GALLERY_PHOTOS} />
            </div>

            {/* Static link-outs, not live SDK embeds — that exact pattern (a script injected
                into document.body) is what broke the Connect page until it was pulled out
                (15 Oct 2026). Same real brand icons/colours Footer.tsx already uses, just no
                script tag, so none of these five can take the homepage down with them. */}
            <div className="home-gallery__social-stack">
              {[
                { name: 'Facebook', href: LINKS.facebook, icon: ART.socialFacebook, color: '#1877F2', label: 'Follow us on Facebook' },
                { name: 'LinkedIn', href: LINKS.linkedin, icon: ART.socialLinkedin, color: '#0A66C2', label: 'Connect with us on LinkedIn' },
                { name: 'YouTube', href: LINKS.youtube, icon: ART.socialYoutube, color: '#FF0000', label: 'Watch our videos on YouTube' },
                { name: 'Instagram', href: LINKS.instagram, icon: ART.socialInstagram, color: '#E4405F', label: 'Follow us on Instagram' },
                { name: 'X', href: LINKS.x, icon: ART.socialX, color: '#000000', label: 'Follow us on X' },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-gallery__social home-focus-dark"
                >
                  <span className="home-gallery__social-icon" style={{ backgroundColor: social.color }}>
                    <Image src={social.icon} alt="" />
                  </span>
                  <span className="home-gallery__social-label">{social.label}</span>
                  <ArrowUpRight aria-hidden="true" size={16} className="home-gallery__social-arrow" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="home-pathways home-section" aria-labelledby="pathways-title">
          <CurvedCorridorText />
          <div className="home-shell">
            <HomeBlock className="home-section-head" effect="none">
              <div>
                <KineticHeading
                  id="pathways-title"
                  className="home-heading"
                  lines={['One relationship.', 'Four ways in.']}
                />
              </div>
              <p>
                Start with the question in front of you. The council connects each pathway
                to the wider bilateral opportunity.
              </p>
            </HomeBlock>

            <div className="home-pathways__grid">
              {HOME_PATHWAYS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <HomeBlock key={item.href} effect="fold" delay={index * 80}>
                    <Link
                      to={item.href}
                      data-reel-tilt="true"
                      data-reel-spotlight="true"
                      className={`home-pathway home-focus-dark${
                        item.featured ? ' home-pathway--featured' : ''
                      }`}
                    >
                      <div className="home-pathway__top">
                        <span>{item.number}</span>
                        <Icon aria-hidden="true" size={28} strokeWidth={1.45} />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                      <span className="home-pathway__link">
                        Explore
                        <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.8} />
                      </span>
                    </Link>
                  </HomeBlock>
                );
              })}
            </div>
          </div>
        </section>

        <section className="home-events home-section" aria-labelledby="events-title">
          <div className="home-shell home-events__layout">
            <HomeBlock className="home-events__copy" effect="left">
              <KineticHeading
                id="events-title"
                className="home-heading"
                lines={['The bilateral relationship', 'is built face to face.']}
              />
              <p className="home-lede-dark">
                INZBC brings specialists, ministers, NZTE, MFAT and the business community
                together for meaningful dialogue.
              </p>
              <p>Be seen in the right place, at the right time and in the right company.</p>
              <div className="home-events__actions">
                <Action href="/events">View events</Action>
                <Action href="/events/past" variant="outline-dark">
                  Event reports
                </Action>
              </div>
              {/* The old site's "Make Connections" section (inzbc.org, checked 18 Aug 2026)
                  paired this same tagline with a Register link and a photo-gallery link out
                  to Facebook/Flickr — both real, both already in LINKS, neither was here. */}
              <div className="home-events__actions home-events__actions--secondary">
                <a href={LINKS.subscribe} target="_blank" rel="noopener noreferrer" className="home-focus-dark">
                  Register for event announcements
                </a>
                <a href={LINKS.facebookAlbums} target="_blank" rel="noopener noreferrer" className="home-focus-dark">
                  View photo gallery
                </a>
              </div>
              {/* inzbusinesssummit.com is parked at Wix with no site connected and 404s
                  (checked 27 Aug 2026) — points at /events, the live page about the same
                  Summit, rather than a dead domain. Repoint at LINKS.summitSite once INZBC
                  reconnects it. */}
              <Link to="/events" className="home-summit-link home-focus-dark">
                <span>
                  <small>Annual flagship</small>
                  INZBC Summit
                </span>
                <ArrowUpRight aria-hidden="true" size={20} />
              </Link>
            </HomeBlock>

            <div data-reel="right" style={{ '--reel-delay': '100ms' } as React.CSSProperties}>
              <EventsGallery />
            </div>
          </div>
        </section>

        <section className="home-membership home-section" aria-labelledby="membership-title">
          <div className="home-membership__line" aria-hidden="true" />
          <ReelSignal words={['Access', 'Intelligence', 'Influence']} tone="dark" />
          <div className="home-shell home-membership__layout">
            <HomeBlock className="home-membership__copy" effect="left">
              <KineticHeading
                id="membership-title"
                className="home-heading home-heading--light"
                lines={['Access is useful.', 'The right access changes outcomes.']}
              />
              <p>
                Meet exporters, importers, investors, universities and government agencies
                working across the corridor.
              </p>
              <div className="home-membership__actions">
                <Action href={LINKS.join}>Become a member</Action>
              </div>
            </HomeBlock>
            <div className="home-membership__benefits">
              {BENEFITS.map(([lead, rest], index) => (
                <HomeBlock
                  key={lead}
                  className="home-benefit"
                  effect="benefit"
                  delay={index * 85}
                >
                  <div>
                    <h3>{lead}</h3>
                    <p>{rest}</p>
                  </div>
                </HomeBlock>
              ))}
            </div>
          </div>
        </section>

        <section className="home-intelligence home-section" aria-labelledby="intelligence-title">
          <div className="home-shell">
            <HomeBlock className="home-section-head home-section-head--wide" effect="none">
              <div>
                <KineticHeading
                  id="intelligence-title"
                  className="home-heading"
                  lines={['Read what is changing', 'and what it means.']}
                />
              </div>
              <Action href="/publications" variant="outline-dark">
                All publications
              </Action>
            </HomeBlock>

            <div className="home-intelligence__grid">
              <HomeBlock
                className="home-publication home-publication--report"
                effect="flip"
                tilt
                spotlight
              >
                <div className="home-publication__cover">
                  <Image src={ART.reportCover} alt="Cover of Grow With India, the New Zealand India Trade Report 2025" loading="lazy" />
                </div>
                <div className="home-publication__copy">
                  <span className="home-card-kicker">Flagship report / 2025</span>
                  <h3>Grow With India</h3>
                  <p>The New Zealand India Trade Report: where the relationship stands and where it can go.</p>
                  <Action href={LINKS.reportIssuu} variant="text">
                    Read the report
                  </Action>
                </div>
              </HomeBlock>

              <HomeBlock
                className="home-publication home-publication--magazine"
                effect="flip"
                delay={100}
                tilt
                spotlight
              >
                <div className="home-publication__copy">
                  <span className="home-card-kicker">The INZBC magazine</span>
                  <h3>Kia Ora India</h3>
                  <p>Member businesses and the people moving between the two markets.</p>
                  <Action href={LINKS.kiaOraIssuu} variant="text">
                    Open the magazine
                  </Action>
                </div>
                <div className="home-publication__cover">
                  <Image src={ART.kiaOraCover} alt="Cover of Kia Ora India, the INZBC magazine" loading="lazy" />
                </div>
              </HomeBlock>

              <div
                className="home-news-card"
                data-reel="scale"
                data-reel-tilt="true"
                data-reel-spotlight="true"
                style={{ '--reel-delay': '160ms' } as React.CSSProperties}
              >
                <Image src={ART.ftaNewEra} alt="Delegation photograph accompanying an INZBC FTA article" loading="lazy" />
                <div className="home-news-card__copy">
                  <span className="home-card-kicker">Latest insight</span>
                  <h3>FTA signals a new era for business</h3>
                  <p>
                    INZBC says the agreement improves market access and certainty, while
                    long-term commercial gains will still depend on trusted partnerships and
                    sustained engagement.
                  </p>
                  <Action
                    href="https://www.inzbc.org/post/india-new-zealand-free-trade-agreement-signals-new-era-for-business-inzbc"
                    variant="text"
                  >
                    Read the announcement
                  </Action>
                </div>
              </div>
            </div>
          </div>
        </section>

        <LatestNews />

        <section className="home-partners home-section" aria-labelledby="partners-title">
          <div className="home-shell">
            <HomeBlock className="home-partners__head" effect="none">
              <KineticHeading
                id="partners-title"
                className="home-heading"
                lines={['Partners', 'and supporters']}
              />
              <p>Organisations supporting INZBC&rsquo;s work across the NZ&ndash;India corridor.</p>
            </HomeBlock>

            <div className="home-partners__groups">
              <HomeBlock className="home-partners__group" effect="left">
                <div className="home-partners__group-head">
                  <span>Business network</span>
                  <p>Strategic, partner and associate relationships</p>
                </div>
                <div className="home-partners__logo-grid">
                  {BUSINESS_PARTNERS.map((partner, index) => (
                    <a
                      key={partner.name}
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-partner-mark home-focus-dark"
                      data-reel="rise"
                      data-logo={partner.logo ? 'true' : 'false'}
                      style={{ '--reel-delay': `${index * 38}ms` } as React.CSSProperties}
                    >
                      <span className="home-partner-mark__art">
                        {partner.logo ? (
                          <Image src={partner.logo} alt={`${partner.name} logo`} loading="lazy" />
                        ) : (
                          <strong>{partner.name}</strong>
                        )}
                      </span>
                      <span className="home-partner-mark__meta">
                        {partner.relationship}
                        <ArrowUpRight aria-hidden="true" size={14} />
                      </span>
                    </a>
                  ))}
                </div>
              </HomeBlock>

              <HomeBlock
                className="home-partners__group home-partners__group--india"
                effect="right"
                delay={120}
              >
                <div className="home-partners__group-head">
                  <span>India industry network</span>
                  <p>Relationships that extend the council&rsquo;s reach on the ground</p>
                </div>
                <div className="home-partners__india-grid">
                  {INDIA_NETWORK.map((partner, index) => (
                    <a
                      key={partner.name}
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-india-mark home-focus-dark"
                      data-reel="rise"
                      data-logo={partner.logo ? 'true' : 'false'}
                      style={{ '--reel-delay': `${index * 58}ms` } as React.CSSProperties}
                    >
                      <span className="home-india-mark__art">
                        {partner.logo ? (
                          <Image src={partner.logo} alt={`${partner.name} logo`} loading="lazy" />
                        ) : (
                          <strong>{partner.name}</strong>
                        )}
                      </span>
                      <span>
                        {partner.relationship}
                        <ArrowUpRight aria-hidden="true" size={14} />
                      </span>
                    </a>
                  ))}
                </div>
              </HomeBlock>
            </div>

            <section
              className="home-partners__stakeholders"
              aria-label="Public sector and industry stakeholders"
              data-reel="scale"
            >
              <span>Strategic networks</span>
              {/* Grid, not a flex-wrap pill row — with this many differently-shaped logos
                  (square icons next to wide wordmarks), letting each pill's width follow its
                  own logo read as disordered. A fixed-size cell per entry doesn't. */}
              <div className="home-partners__stakeholders-grid">
                {PUBLIC_SECTOR_NETWORK.map(({ name, href, logo, stacked }) => {
                  const content = (
                    <>
                      <span className="home-partners__stakeholder-art" data-stacked={stacked ? 'true' : undefined}>
                        {logo ? <Image src={logo} alt="" loading="lazy" /> : <strong>{name}</strong>}
                      </span>
                      {logo ? <span className="home-partners__stakeholder-name">{name}</span> : null}
                    </>
                  );
                  return href ? (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="home-focus-dark">
                      {content}
                    </a>
                  ) : (
                    <span key={name}>{content}</span>
                  );
                })}
              </div>
            </section>
            <div className="home-partners__action">
              <Action href="/partners" variant="outline-dark">
                View partnerships
              </Action>
            </div>
          </div>
        </section>

        <section className="home-conversion" aria-labelledby="conversion-title">
          <div className="home-shell">
            <HomeBlock className="home-conversion__lead" effect="none">
              <KineticHeading
                id="conversion-title"
                className="home-display home-conversion__title"
                lines={['Your next India conversation', 'can start here.']}
              />
            </HomeBlock>

            <ConversionRoute />

            <div className="home-conversion__grid">
              <HomeBlock
                className="home-conversion-card home-conversion-card--lime"
                effect="flip"
                tilt
                spotlight
              >
                <span className="home-card-kicker">Membership</span>
                <h3>Join the council</h3>
                <p>Connect your organisation to the people and intelligence shaping the corridor.</p>
                <Action href={LINKS.join} variant="outline-dark">
                  Become a member
                </Action>
              </HomeBlock>

              <HomeBlock
                className="home-conversion-card home-conversion-card--plum"
                effect="flip"
                delay={100}
                tilt
                spotlight
              >
                <span className="home-card-kicker">Stay informed</span>
                <h3>Trade updates, in your inbox</h3>
                <p>FTA developments, council news and event announcements.</p>
                <Action href={LINKS.subscribe} variant="outline-light">
                  Subscribe
                </Action>
              </HomeBlock>

              <HomeContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      </div>
    </ClickSpark>
  );
}
