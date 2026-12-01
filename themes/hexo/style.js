/* eslint-disable react/no-unknown-property */
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
import { siteConfig } from '@/lib/config'
import CONFIG from './config'

/**
 * 这里的css样式只对当前主题生效
 * 主题客制化css
 * @returns
 */
const Style = () => {
  const legacyThemeColor = siteConfig('HEXO_THEME_COLOR', '#66CCFF', CONFIG)
  const primary = siteConfig('HEXO_COLOR_PRIMARY', '#2CA6F0', CONFIG)
  const primaryDark = siteConfig('HEXO_COLOR_PRIMARY_DARK', '#66CCFF', CONFIG)
  const background = siteConfig('HEXO_COLOR_BG', '#F2FAFF', CONFIG)
  const backgroundDark = siteConfig('HEXO_COLOR_BG_DARK', '#08111F', CONFIG)
  const surface = siteConfig('HEXO_COLOR_CARD', 'rgba(255, 255, 255, 0.84)', CONFIG)
  const surfaceDark = siteConfig('HEXO_COLOR_CARD_DARK', 'rgba(13, 25, 42, 0.82)', CONFIG)
  const title = siteConfig('HEXO_COLOR_TITLE', '#15324B', CONFIG)
  const titleDark = siteConfig('HEXO_COLOR_TITLE_DARK', '#EBF8FF', CONFIG)
  const text = siteConfig('HEXO_COLOR_TEXT', '#2C4A66', CONFIG)
  const textDark = siteConfig('HEXO_COLOR_TEXT_DARK', '#C8DFEF', CONFIG)
  const textSecondary = siteConfig('HEXO_COLOR_TEXT_SECONDARY', '#6B8BA4', CONFIG)
  const textSecondaryDark = siteConfig('HEXO_COLOR_TEXT_SECONDARY_DARK', '#7EA5C4', CONFIG)
  const border = siteConfig('HEXO_COLOR_BORDER', 'rgba(102, 204, 255, 0.28)', CONFIG)
  const borderDark = siteConfig('HEXO_COLOR_BORDER_DARK', 'rgba(102, 204, 255, 0.22)', CONFIG)

  return (
    <style jsx global>{`
      :root {
        --tianyi-blue: ${legacyThemeColor || '#66CCFF'};
        --tianyi-deep: #1E98E5;
        --tianyi-jade: #4ED9C2;
        --tianyi-ice: #E6F7FF;
        --tianyi-glow: rgba(102, 204, 255, 0.34);
        --tianyi-wave-base: #F2FAFF;
      }

      .dark {
        --tianyi-glow: rgba(102, 204, 255, 0.42);
        --tianyi-wave-base: #08111F;
      }

      #theme-hexo {
        --hexo-color-primary-light: ${primary};
        --hexo-color-primary-dark: ${primaryDark};
        --hexo-color-bg-light: ${background};
        --hexo-color-bg-dark: ${backgroundDark};
        --hexo-color-card-light: ${surface};
        --hexo-color-card-dark: ${surfaceDark};
        --hexo-color-title-light: ${title};
        --hexo-color-title-dark: ${titleDark};
        --hexo-color-text-light: ${text};
        --hexo-color-text-dark: ${textDark};
        --hexo-color-text-secondary-light: ${textSecondary};
        --hexo-color-text-secondary-dark: ${textSecondaryDark};
        --hexo-color-border-light: ${border};
        --hexo-color-border-dark: ${borderDark};
        --theme-color: var(--hexo-color-primary-light);
        --hexo-color-bg: var(--hexo-color-bg-light);
        --hexo-color-card: var(--hexo-color-card-light);
        --hexo-color-title: var(--hexo-color-title-light);
        --hexo-color-text: var(--hexo-color-text-light);
        --hexo-color-text-secondary: var(--hexo-color-text-secondary-light);
        --hexo-color-border: var(--hexo-color-border-light);
      }

      .dark #theme-hexo {
        --theme-color: var(--hexo-color-primary-dark);
        --hexo-color-bg: var(--hexo-color-bg-dark);
        --hexo-color-card: var(--hexo-color-card-dark);
        --hexo-color-title: var(--hexo-color-title-dark);
        --hexo-color-text: var(--hexo-color-text-dark);
        --hexo-color-text-secondary: var(--hexo-color-text-secondary-dark);
        --hexo-color-border: var(--hexo-color-border-dark);
      }

      /* 全局天依蓝星海背景 + 祥云中国结五线谱印花纹理 */
      #theme-hexo,
      #theme-hexo .bg-hexo-background-gray {
        background-color: var(--hexo-color-bg);
        background-image:
          url('/tianyi/pattern-light.svg'),
          radial-gradient(circle at 12% 16%, rgba(102, 204, 255, 0.18), transparent 36%),
          radial-gradient(circle at 88% 22%, rgba(78, 217, 194, 0.14), transparent 34%),
          radial-gradient(circle at 50% 85%, rgba(102, 204, 255, 0.12), transparent 42%);
        background-size: 260px 260px, auto, auto, auto;
        background-repeat: repeat, no-repeat, no-repeat, no-repeat;
        background-attachment: fixed;
        cursor: url('/tianyi/cursor-default.svg') 4 3, auto;
      }

      .dark #theme-hexo,
      .dark #theme-hexo .bg-hexo-background-gray {
        background-color: var(--hexo-color-bg-dark) !important;
        background-image:
          url('/tianyi/pattern-dark.svg'),
          radial-gradient(circle at 15% 18%, rgba(102, 204, 255, 0.15), transparent 38%),
          radial-gradient(circle at 86% 24%, rgba(78, 217, 194, 0.10), transparent 36%),
          radial-gradient(circle at 50% 90%, rgba(30, 152, 229, 0.12), transparent 45%);
        background-size: 260px 260px, auto, auto, auto;
        background-repeat: repeat, no-repeat, no-repeat, no-repeat;
        background-attachment: fixed;
      }

      /* 洛天依音符交互指针 */
      #theme-hexo a,
      #theme-hexo button,
      #theme-hexo .cursor-pointer,
      #theme-hexo [role='button'] {
        cursor: url('/tianyi/cursor-pointer.svg') 8 6, pointer;
      }

      /* 顶部导航栏玻璃拟态 */
      #theme-hexo #sticky-nav {
        backdrop-filter: blur(14px) saturate(165%) !important;
        -webkit-backdrop-filter: blur(14px) saturate(165%) !important;
      }

      #theme-hexo #sticky-nav.bg-white {
        background-color: rgba(242, 250, 255, 0.80) !important;
        border-bottom: 1px solid rgba(102, 204, 255, 0.28) !important;
        box-shadow: 0 8px 28px rgba(30, 152, 229, 0.08) !important;
      }

      .dark #theme-hexo #sticky-nav.dark\:bg-hexo-black-gray {
        background-color: rgba(8, 17, 31, 0.78) !important;
        border-bottom: 1px solid rgba(102, 204, 255, 0.22) !important;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35) !important;
      }

      /* 卡片统一天依蓝毛玻璃、微光边框与角落祥云中国结印花水印 */
      #theme-hexo #blog-post-card,
      #theme-hexo .card,
      #theme-hexo #announcement-wrapper,
      #theme-hexo .article,
      #theme-hexo #article-wrapper {
        background-color: var(--hexo-color-card) !important;
        border: 1px solid var(--hexo-color-border) !important;
        backdrop-filter: blur(14px) saturate(150%);
        -webkit-backdrop-filter: blur(14px) saturate(150%);
        border-radius: 1rem !important;
        box-shadow:
          0 8px 28px rgba(21, 50, 75, 0.06),
          0 1px 0 rgba(255, 255, 255, 0.65) inset;
        transition:
          transform 260ms cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 260ms ease,
          border-color 260ms ease;
      }

      #theme-hexo #blog-post-card,
      #theme-hexo .tianyi-card-surface,
      #theme-hexo .tianyi-copyright-card {
        background-image: url('/tianyi/card-watermark.svg');
        background-repeat: no-repeat;
        background-position: right -6px bottom -6px;
        background-size: 196px 134px;
      }

      .dark #theme-hexo #blog-post-card,
      .dark #theme-hexo .card,
      .dark #theme-hexo #announcement-wrapper,
      .dark #theme-hexo .article,
      .dark #theme-hexo #article-wrapper {
        box-shadow:
          0 10px 30px rgba(0, 0, 0, 0.35),
          0 1px 0 rgba(102, 204, 255, 0.14) inset;
      }

      #theme-hexo #blog-post-card:hover {
        transform: translateY(-4px);
        border-color: rgba(102, 204, 255, 0.72) !important;
        box-shadow:
          0 16px 38px rgba(102, 204, 255, 0.22),
          0 0 0 1px rgba(102, 204, 255, 0.25);
      }

      #theme-hexo .card:hover,
      #theme-hexo #announcement-wrapper:hover {
        border-color: rgba(102, 204, 255, 0.56) !important;
        box-shadow: 0 12px 32px rgba(102, 204, 255, 0.16);
      }

      /* 公告卡片顶部天依蓝渐进饰条 */
      #theme-hexo #announcement-wrapper {
        position: relative;
        overflow: hidden;
      }

      #theme-hexo #announcement-wrapper::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #66CCFF 0%, #4ED9C2 55%, #66CCFF 100%);
      }

      #theme-hexo #announcement-wrapper .fa-bullhorn {
        color: #66CCFF;
      }

      #theme-hexo #blog-post-card h2 .menu-link {
        color: var(--hexo-color-title);
      }

      #theme-hexo #blog-post-card main,
      #theme-hexo #blog-post-card p {
        color: var(--hexo-color-text);
      }

      #theme-hexo #blog-post-card .text-gray-400 {
        color: var(--hexo-color-text-secondary);
      }

      /* Hero 首屏星光与水波纹 */
      #theme-hexo .tianyi-hero-badge {
        background: rgba(102, 204, 255, 0.18);
        border: 1px solid rgba(102, 204, 255, 0.55);
        color: #EBF8FF;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow: 0 4px 20px rgba(102, 204, 255, 0.28);
      }

      #theme-hexo .tianyi-badge-dot {
        width: 8px;
        height: 8px;
        border-radius: 9999px;
        background: linear-gradient(135deg, #66CCFF, #4ED9C2);
        box-shadow: 0 0 10px #66CCFF;
      }

      #theme-hexo .tianyi-hero-title {
        text-shadow:
          0 2px 14px rgba(8, 17, 31, 0.65),
          0 0 28px rgba(102, 204, 255, 0.55);
        letter-spacing: 0.03em;
      }

      #theme-hexo .tianyi-hero-subtitle {
        text-shadow:
          0 2px 10px rgba(8, 17, 31, 0.6),
          0 0 18px rgba(102, 204, 255, 0.45);
      }

      #theme-hexo .tianyi-waves-wrapper {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        height: 76px;
        overflow: hidden;
        line-height: 0;
        z-index: 9;
        pointer-events: none;
      }

      #theme-hexo .tianyi-waves {
        position: relative;
        width: 100%;
        height: 76px;
      }

      #theme-hexo .tianyi-parallax > use {
        animation: tianyi-wave-move 22s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
      }

      #theme-hexo .tianyi-wave-1 {
        fill: rgba(102, 204, 255, 0.24);
        animation-delay: -2s;
        animation-duration: 9s;
      }

      #theme-hexo .tianyi-wave-2 {
        fill: rgba(78, 217, 194, 0.18);
        animation-delay: -3s;
        animation-duration: 13s;
      }

      #theme-hexo .tianyi-wave-3 {
        fill: color-mix(in srgb, var(--tianyi-wave-base) 65%, #66CCFF 35%);
        animation-delay: -4s;
        animation-duration: 17s;
      }

      #theme-hexo .tianyi-wave-4 {
        fill: var(--tianyi-wave-base);
        animation-delay: -5s;
        animation-duration: 24s;
      }

      @keyframes tianyi-wave-move {
        0% {
          transform: translate3d(-90px, 0, 0);
        }
        100% {
          transform: translate3d(85px, 0, 0);
        }
      }

      /* 个人资料卡天依光环头像与徽章 */
      #theme-hexo .tianyi-avatar-ring {
        padding: 4px;
        border-radius: 9999px;
        background: linear-gradient(135deg, #66CCFF 0%, #4ED9C2 50%, #38A3E8 100%);
        box-shadow: 0 0 24px rgba(102, 204, 255, 0.42);
        transition: transform 300ms ease, box-shadow 300ms ease;
      }

      #theme-hexo .tianyi-avatar-ring:hover {
        transform: scale(1.05) rotate(3deg);
        box-shadow: 0 0 32px rgba(102, 204, 255, 0.65);
      }

      #theme-hexo .tianyi-avatar-img {
        border: 3px solid rgba(255, 255, 255, 0.92);
        object-fit: cover;
      }

      .dark #theme-hexo .tianyi-avatar-img {
        border-color: #0D192A;
      }

      #theme-hexo .tianyi-author-name {
        background: linear-gradient(90deg, #1E98E5, #2DB6E8, #38C9B8);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .dark #theme-hexo .tianyi-author-name {
        background: linear-gradient(90deg, #66CCFF, #9BE5FF, #5EEAD4);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      #theme-hexo .tianyi-profile-pill {
        display: inline-flex;
        align-items: center;
        padding: 0.2rem 0.75rem;
        font-size: 0.72rem;
        letter-spacing: 0.04em;
        border-radius: 9999px;
        color: #167FC2;
        background: rgba(102, 204, 255, 0.16);
        border: 1px solid rgba(102, 204, 255, 0.36);
      }

      .dark #theme-hexo .tianyi-profile-pill {
        color: #8CE0FF;
        background: rgba(102, 204, 255, 0.14);
        border-color: rgba(102, 204, 255, 0.32);
      }

      /* 头像旁碧玉中国结挂饰与星芒 */
      #theme-hexo .tianyi-avatar-knot {
        position: absolute;
        right: -6px;
        bottom: -2px;
        animation: tianyi-knot-sway 4.2s ease-in-out infinite;
        transform-origin: top center;
      }

      #theme-hexo .tianyi-avatar-star {
        position: absolute;
        left: -4px;
        top: 6px;
        animation: tianyi-twinkle 2.8s ease-in-out infinite;
      }

      @keyframes tianyi-knot-sway {
        0%, 100% { transform: rotate(-6deg); }
        50% { transform: rotate(7deg); }
      }

      @keyframes tianyi-twinkle {
        0%, 100% { opacity: 0.55; transform: scale(0.92); }
        50% { opacity: 1; transform: scale(1.18); }
      }

      /* Vocaloid 声波律动指示条 */
      .tianyi-eq-bar {
        display: inline-block;
        width: 2.5px;
        border-radius: 9999px;
        background: linear-gradient(180deg, #8EF7E6, #66CCFF);
        animation: tianyi-eq-bounce 1.2s ease-in-out infinite;
      }

      .tianyi-eq-1 { height: 5px; animation-delay: 0s; }
      .tianyi-eq-2 { height: 11px; animation-delay: 0.2s; }
      .tianyi-eq-3 { height: 7px; animation-delay: 0.4s; }
      .tianyi-eq-4 { height: 10px; animation-delay: 0.6s; }

      @keyframes tianyi-eq-bounce {
        0%, 100% { transform: scaleY(0.45); opacity: 0.7; }
        50% { transform: scaleY(1.1); opacity: 1; }
      }

      /* Hero 漂浮音符与中国结粒子 */
      #theme-hexo .tianyi-hero-floater {
        position: absolute;
        color: rgba(174, 234, 255, 0.72);
        font-size: 1.35rem;
        text-shadow: 0 0 14px rgba(102, 204, 255, 0.8);
        animation: tianyi-float-drift 7.5s ease-in-out infinite;
      }

      #theme-hexo .tianyi-floater-1 { top: 24%; left: 12%; font-size: 1.7rem; animation-delay: 0s; }
      #theme-hexo .tianyi-floater-2 { top: 30%; right: 14%; font-size: 1.5rem; animation-delay: -1.8s; color: rgba(142, 247, 230, 0.78); }
      #theme-hexo .tianyi-floater-3 { bottom: 26%; left: 18%; font-size: 1.2rem; animation-delay: -3.2s; }
      #theme-hexo .tianyi-floater-4 { bottom: 28%; right: 17%; font-size: 1.6rem; animation-delay: -4.5s; }
      #theme-hexo .tianyi-floater-5 { top: 48%; left: 7%; font-size: 1.1rem; animation-delay: -2.4s; color: rgba(142, 247, 230, 0.75); }
      #theme-hexo .tianyi-floater-6 { top: 52%; right: 8%; animation-delay: -5.1s; }

      @keyframes tianyi-float-drift {
        0%, 100% { transform: translateY(0px) rotate(-4deg); opacity: 0.55; }
        50% { transform: translateY(-16px) rotate(6deg); opacity: 0.95; }
      }

      /* 顶部流光音律进度条 */
      .tianyi-top-progress-track {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        z-index: 60;
        pointer-events: none;
        background: rgba(102, 204, 255, 0.14);
      }

      .tianyi-top-progress-bar {
        position: relative;
        height: 100%;
        background: linear-gradient(90deg, #2CA6F0 0%, #66CCFF 55%, #4ED9C2 100%);
        box-shadow: 0 0 12px rgba(102, 204, 255, 0.85);
        transition: width 80ms linear;
      }

      .tianyi-progress-note {
        position: absolute;
        right: -6px;
        top: -7px;
        font-size: 12px;
        color: #66CCFF;
        text-shadow: 0 0 8px rgba(102, 204, 255, 0.9);
      }

      /* 点击音符星芒粒子特效 */
      .tianyi-click-particle {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        user-select: none;
        font-weight: 700;
        text-shadow: 0 0 10px rgba(102, 204, 255, 0.65);
        animation: tianyi-particle-burst 800ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes tianyi-particle-burst {
        0% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(0.75) rotate(0deg);
        }
        100% {
          opacity: 0;
          transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.25) rotate(var(--rot));
        }
      }

      /* 目录阅读进度条与版权卡片、标签、页脚徽章 */
      #theme-hexo .tianyi-toc-progress {
        background: linear-gradient(90deg, #2CA6F0, #66CCFF, #4ED9C2);
      }

      #theme-hexo .tianyi-copyright-card {
        background-color: rgba(230, 247, 255, 0.62);
      }

      .dark #theme-hexo .tianyi-copyright-card {
        background-color: rgba(13, 25, 42, 0.72);
      }

      #theme-hexo .tianyi-tag-pill {
        border: 1px solid rgba(102, 204, 255, 0.35);
      }

      #theme-hexo .tianyi-footer-badge {
        color: #167FC2;
        background: rgba(102, 204, 255, 0.14);
        border: 1px solid rgba(102, 204, 255, 0.34);
      }

      .dark #theme-hexo .tianyi-footer-badge {
        color: #8CE0FF;
        background: rgba(102, 204, 255, 0.12);
        border-color: rgba(102, 204, 255, 0.3);
      }

      /* 洛天依右下角固定悬浮看板娘舞台与气泡 */
      .tianyi-live2d-stage {
        padding-top: 3.1rem;
      }

      .tianyi-live2d-bubble {
        position: absolute;
        top: 0;
        right: 4px;
        width: 232px;
        padding: 0.52rem 0.82rem;
        border-radius: 0.9rem;
        font-size: 0.76rem;
        line-height: 1.45;
        color: #15324B;
        background: rgba(255, 255, 255, 0.94);
        border: 1px solid rgba(102, 204, 255, 0.62);
        box-shadow: 0 8px 24px rgba(102, 204, 255, 0.28);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        text-align: left;
        z-index: 25;
      }

      .dark .tianyi-live2d-bubble {
        color: #E6F7FF;
        background: rgba(13, 25, 42, 0.94);
        border-color: rgba(102, 204, 255, 0.52);
        box-shadow: 0 8px 26px rgba(0, 0, 0, 0.45);
      }

      .tianyi-live2d-tag {
        display: inline-block;
        margin-right: 0.4rem;
        padding: 0.05rem 0.45rem;
        border-radius: 9999px;
        font-size: 0.68rem;
        font-weight: 600;
        color: #ffffff;
        background: linear-gradient(135deg, #66CCFF, #2CA6F0);
      }

      .tianyi-live2d-bar {
        margin-top: -12px;
        color: #15324B;
        background: rgba(255, 255, 255, 0.88);
        border: 1px solid rgba(102, 204, 255, 0.55);
        box-shadow: 0 6px 20px rgba(102, 204, 255, 0.25);
        backdrop-filter: blur(10px);
      }

      .dark .tianyi-live2d-bar {
        color: #E6F7FF;
        background: rgba(13, 25, 42, 0.9);
        border-color: rgba(102, 204, 255, 0.45);
      }

      .tianyi-live2d-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: linear-gradient(135deg, #66CCFF, #4ED9C2);
        box-shadow: 0 0 8px #66CCFF;
      }

      .tianyi-live2d-btn {
        width: 20px;
        height: 20px;
        border-radius: 9999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(102, 204, 255, 0.18);
        color: #167FC2;
        transition: all 180ms ease;
      }

      .dark .tianyi-live2d-btn {
        color: #8CE0FF;
      }

      .tianyi-live2d-btn:hover {
        background: #66CCFF;
        color: #ffffff;
      }

      .tianyi-live2d-restore {
        color: #ffffff;
        background: linear-gradient(135deg, #66CCFF, #2CA6F0);
        border: 1px solid rgba(255, 255, 255, 0.45);
        box-shadow: 0 8px 22px rgba(44, 166, 240, 0.4);
        transition: transform 200ms ease, box-shadow 200ms ease;
      }

      .tianyi-live2d-restore:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 26px rgba(102, 204, 255, 0.55);
      }

      @media (prefers-reduced-motion: reduce) {
        #theme-hexo .tianyi-parallax > use,
        #theme-hexo .tianyi-hero-floater,
        #theme-hexo .tianyi-avatar-knot,
        #theme-hexo .tianyi-avatar-star,
        .tianyi-eq-bar {
          animation: none !important;
        }
      }

      /* 菜单下划线渐变动画 */
      #theme-hexo .menu-link {
        text-decoration: none;
        background-image: linear-gradient(90deg, #66CCFF, #4ED9C2);
        background-repeat: no-repeat;
        background-position: bottom center;
        background-size: 0 2px;
        transition: background-size 180ms ease-in-out, color 180ms ease;
      }

      #theme-hexo .menu-link:hover {
        background-size: 100% 2px;
        color: var(--theme-color);
      }

      /* 文章列表中标题行悬浮时的文字颜色 */
      #theme-hexo h2:hover .menu-link,
      .dark #theme-hexo h2:hover .menu-link {
        color: var(--theme-color) !important;
      }

      /* 下拉菜单、标签、按钮天依蓝交互态 */
      #theme-hexo li[class*='hover:bg-indigo-500']:hover,
      #theme-hexo a[class*='hover:bg-indigo-400']:hover,
      #theme-hexo div[class*='hover:bg-indigo-400']:hover,
      #theme-hexo .hover\:bg-indigo-400:hover,
      #theme-hexo .bg-indigo-400,
      #theme-hexo a[class*='hover:bg-indigo-600']:hover,
      #theme-hexo div[class*='hover:bg-indigo-500']:hover,
      #theme-hexo .hover\:bg-blue-600:hover {
        background-color: var(--theme-color) !important;
        color: #ffffff !important;
      }

      #theme-hexo i[class*='hover:text-indigo-600']:hover,
      .dark #theme-hexo i[class*='dark:hover:text-indigo-400']:hover,
      #theme-hexo #nav div[class*='hover:text-indigo-600']:hover,
      .dark #theme-hexo #nav div[class*='dark:hover:text-indigo-400']:hover,
      #theme-hexo div[class*='hover:text-indigo-600']:hover,
      #theme-hexo div[class*='hover:text-indigo-400']:hover,
      #theme-hexo .text-indigo-400,
      #theme-hexo .text-indigo-800,
      .dark #theme-hexo .dark\:text-indigo-400,
      #theme-hexo a[class*='hover:text-indigo-800']:hover,
      .dark #theme-hexo a[class*='dark:hover:text-indigo-300']:hover {
        color: var(--theme-color) !important;
      }

      #theme-hexo .border-indigo-400,
      #theme-hexo .border-indigo-500,
      #theme-hexo .border-indigo-800,
      .dark #theme-hexo .dark\:border-indigo-400,
      .dark #theme-hexo .dark\:border-white,
      #theme-hexo li[class*='hover:border-indigo-500']:hover,
      .dark #theme-hexo li[class*='dark:hover:border-indigo-300']:hover,
      .dark #theme-hexo li[class*='dark:border-indigo-400'] {
        border-color: var(--theme-color) !important;
      }

      /* 右下角悬浮按钮天依蓝玻璃胶囊 */
      #theme-hexo .tianyi-float-area {
        background: linear-gradient(160deg, rgba(102, 204, 255, 0.92), rgba(30, 152, 229, 0.92)) !important;
        box-shadow: 0 10px 26px rgba(30, 152, 229, 0.34);
        border: 1px solid rgba(255, 255, 255, 0.35);
        backdrop-filter: blur(10px);
      }

      .dark #theme-hexo .tianyi-float-area {
        background: rgba(13, 25, 42, 0.88) !important;
        border-color: rgba(102, 204, 255, 0.45);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.48);
      }

      #theme-hexo .bg-indigo-500,
      .dark #theme-hexo .dark\:bg-indigo-500,
      #theme-hexo .bg-indigo-600 {
        background-color: var(--theme-color) !important;
      }

      /* 目录项样式 */
      .dark #theme-hexo .catalog-item {
        color: #C8DFEF !important;
        border-color: rgba(102, 204, 255, 0.25) !important;
      }

      .dark #theme-hexo .catalog-item:hover {
        color: #66CCFF !important;
      }

      .dark #theme-hexo .catalog-item.font-bold {
        color: #66CCFF !important;
        border-color: #66CCFF !important;
      }

      /* 文章正文 Notion 排版天依蓝精调 */
      #theme-hexo .notion-h1,
      #theme-hexo .notion-h2 {
        border-left: 4px solid #66CCFF;
        padding-left: 0.7rem;
        border-radius: 2px;
      }

      #theme-hexo .notion-quote {
        border-left: 4px solid #66CCFF !important;
        background: rgba(102, 204, 255, 0.08);
        border-radius: 0 0.65rem 0.65rem 0;
        padding: 0.75rem 1rem !important;
      }

      #theme-hexo .notion-inline-code {
        color: #167FC2 !important;
        background: rgba(102, 204, 255, 0.16) !important;
        border-radius: 0.35rem;
        padding: 0.12rem 0.38rem;
      }

      .dark #theme-hexo .notion-inline-code {
        color: #7AD6FF !important;
        background: rgba(102, 204, 255, 0.18) !important;
      }

      #theme-hexo .notion-code {
        border-radius: 0.85rem !important;
        border: 1px solid rgba(102, 204, 255, 0.25);
        box-shadow: 0 8px 24px rgba(15, 35, 58, 0.08);
      }

      #theme-hexo .notion-link {
        color: var(--theme-color);
        border-bottom-color: rgba(102, 204, 255, 0.55);
      }

      /* 头图渐变遮罩 */
      #theme-hexo .header-cover::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          to bottom,
          rgba(8, 22, 40, 0.52) 0%,
          rgba(16, 44, 74, 0.22) 22%,
          rgba(102, 204, 255, 0.06) 50%,
          rgba(12, 32, 56, 0.28) 80%,
          rgba(8, 17, 31, 0.58) 100%
        );
      }

      #theme-hexo #article-header-cover {
        background: linear-gradient(
          180deg,
          rgba(8, 20, 38, 0.62) 0%,
          rgba(13, 34, 62, 0.56) 60%,
          rgba(8, 17, 31, 0.78) 100%
        ) !important;
      }

      /* 首页大按钮天依蓝磨砂胶囊 */
      #theme-hexo #home-nav-button a {
        color: #ffffff !important;
        border: 1px solid rgba(102, 204, 255, 0.52);
        background: rgba(12, 28, 48, 0.34);
        backdrop-filter: blur(8px);
        border-radius: 9999px;
        transition: all 220ms ease;
      }

      #theme-hexo #home-nav-button a:hover {
        color: #ffffff !important;
        background: linear-gradient(135deg, #66CCFF, #2CA6F0) !important;
        border-color: #66CCFF;
        box-shadow: 0 6px 20px rgba(102, 204, 255, 0.45);
        transform: translateY(-2px);
      }

      /* 页脚美化 */
      #theme-hexo .tianyi-footer {
        background: rgba(255, 255, 255, 0.72);
        border-top: 1px solid rgba(102, 204, 255, 0.28);
        color: #466580;
        backdrop-filter: blur(12px);
      }

      .dark #theme-hexo .tianyi-footer {
        background: rgba(8, 17, 31, 0.85);
        border-top-color: rgba(102, 204, 255, 0.22);
        color: #9BBAD2;
      }

      /* APlayer 音乐播放器天依蓝皮肤与深色适配 */
      .aplayer {
        border-radius: 0.85rem !important;
        border: 1px solid rgba(102, 204, 255, 0.4) !important;
        box-shadow: 0 8px 26px rgba(102, 204, 255, 0.22) !important;
        overflow: hidden;
      }

      .aplayer .aplayer-played,
      .aplayer .aplayer-thumb,
      .aplayer .aplayer-volume {
        background: #66CCFF !important;
      }

      .dark .aplayer {
        background: rgba(13, 25, 42, 0.92) !important;
        color: #E6F7FF !important;
      }

      .dark .aplayer .aplayer-info,
      .dark .aplayer .aplayer-list {
        background: transparent !important;
        border-color: rgba(102, 204, 255, 0.18) !important;
      }

      .dark .aplayer .aplayer-list ol li {
        border-top-color: rgba(102, 204, 255, 0.14) !important;
        color: #C8DFEF !important;
      }

      .dark .aplayer .aplayer-list ol li:hover,
      .dark .aplayer .aplayer-list ol li.aplayer-list-light {
        background: rgba(102, 204, 255, 0.18) !important;
      }

      /* Gitalk 评论区天依蓝风格 */
      .gt-container .gt-btn {
        background: linear-gradient(135deg, #66CCFF, #2CA6F0) !important;
        border-color: #66CCFF !important;
        border-radius: 0.65rem !important;
      }

      .gt-container a,
      .gt-container .gt-header-controls-tip {
        color: #2CA6F0 !important;
      }

      .dark .gt-container .gt-header-textarea,
      .dark .gt-container .gt-comment-content {
        background: rgba(13, 25, 42, 0.85) !important;
        color: #E6F7FF !important;
        border-color: rgba(102, 204, 255, 0.25) !important;
      }

      .tk-footer {
        opacity: 0;
      }

      /* 文本选区天依蓝 */
      ::selection {
        background: rgba(102, 204, 255, 0.35);
        color: inherit;
      }

      /* 自定义天依蓝渐变滚动条 */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #66CCFF, #4ED9C2);
        border-radius: 9999px;
      }

      * {
        scrollbar-width: thin;
        scrollbar-color: #66CCFF transparent;
      }

      ${themeConsoleStyle('hexo', CONFIG)}
    `}</style>
  )
}

export { Style }
