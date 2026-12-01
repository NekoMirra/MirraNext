/* eslint-disable react/no-unknown-property */
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
import { siteConfig } from '@/lib/config'
import CONFIG from './config'

/**
 * 洛天依深度二次元博客主题样式（#66CCFF 天依蓝 × 樱花粉 × 碧玉青）
 */
const Style = () => {
  const legacyThemeColor = siteConfig('HEXO_THEME_COLOR', '#66CCFF', CONFIG)
  const primary = siteConfig('HEXO_COLOR_PRIMARY', '#2CA6F0', CONFIG)
  const primaryDark = siteConfig('HEXO_COLOR_PRIMARY_DARK', '#66CCFF', CONFIG)
  const background = siteConfig('HEXO_COLOR_BG', '#F3FAFF', CONFIG)
  const backgroundDark = siteConfig('HEXO_COLOR_BG_DARK', '#0A1324', CONFIG)
  const surface = siteConfig('HEXO_COLOR_CARD', 'rgba(255, 255, 255, 0.90)', CONFIG)
  const surfaceDark = siteConfig('HEXO_COLOR_CARD_DARK', 'rgba(15, 28, 48, 0.88)', CONFIG)
  const title = siteConfig('HEXO_COLOR_TITLE', '#15324B', CONFIG)
  const titleDark = siteConfig('HEXO_COLOR_TITLE_DARK', '#EBF8FF', CONFIG)
  const text = siteConfig('HEXO_COLOR_TEXT', '#2C4A66', CONFIG)
  const textDark = siteConfig('HEXO_COLOR_TEXT_DARK', '#C8DFEF', CONFIG)
  const textSecondary = siteConfig('HEXO_COLOR_TEXT_SECONDARY', '#6B8BA4', CONFIG)
  const textSecondaryDark = siteConfig('HEXO_COLOR_TEXT_SECONDARY_DARK', '#7EA5C4', CONFIG)
  const border = siteConfig('HEXO_COLOR_BORDER', 'rgba(102, 204, 255, 0.52)', CONFIG)
  const borderDark = siteConfig('HEXO_COLOR_BORDER_DARK', 'rgba(102, 204, 255, 0.34)', CONFIG)

  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@500;700;800&family=ZCOOL+KuaiLe&display=swap');
      @import url('https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/style.css');

      :root {
        --tianyi-blue: ${legacyThemeColor || '#66CCFF'};
        --tianyi-deep: #1E98E5;
        --tianyi-pink: #FF88BA;
        --tianyi-pink-soft: #FFE4F0;
        --tianyi-jade: #4ED9C2;
        --tianyi-ice: #E6F7FF;
        --tianyi-glow: rgba(102, 204, 255, 0.42);
        --tianyi-wave-base: #F3FAFF;
        --tianyi-font-display: 'ZCOOL KuaiLe', 'M PLUS Rounded 1c', 'LXGW WenKai Screen', 'PingFang SC', 'Microsoft YaHei', sans-serif;
        --tianyi-font-body: 'LXGW WenKai Screen', 'M PLUS Rounded 1c', 'PingFang SC', 'Microsoft YaHei', sans-serif;
      }

      .dark {
        --tianyi-glow: rgba(102, 204, 255, 0.5);
        --tianyi-wave-base: #0A1324;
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
        font-family: var(--tianyi-font-body) !important;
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

      /* 全局二次元粉蓝梦幻网格 + 天依印花纹理 */
      #theme-hexo,
      #theme-hexo .bg-hexo-background-gray {
        background-color: var(--hexo-color-bg);
        background-image:
          radial-gradient(rgba(102, 204, 255, 0.22) 1px, transparent 1px),
          url('/tianyi/pattern-light.svg'),
          radial-gradient(circle at 12% 16%, rgba(102, 204, 255, 0.24), transparent 36%),
          radial-gradient(circle at 86% 18%, rgba(255, 158, 199, 0.18), transparent 34%),
          radial-gradient(circle at 52% 88%, rgba(78, 217, 194, 0.16), transparent 42%);
        background-size: 22px 22px, 260px 260px, auto, auto, auto;
        background-repeat: repeat, repeat, no-repeat, no-repeat, no-repeat;
        background-attachment: fixed;
        cursor: url('/tianyi/cursor-default.svg') 4 3, auto;
      }

      .dark #theme-hexo,
      .dark #theme-hexo .bg-hexo-background-gray {
        background-color: var(--hexo-color-bg-dark) !important;
        background-image:
          radial-gradient(rgba(102, 204, 255, 0.14) 1px, transparent 1px),
          url('/tianyi/pattern-dark.svg'),
          radial-gradient(circle at 15% 18%, rgba(102, 204, 255, 0.18), transparent 38%),
          radial-gradient(circle at 86% 24%, rgba(255, 136, 186, 0.12), transparent 36%),
          radial-gradient(circle at 50% 90%, rgba(30, 152, 229, 0.15), transparent 45%);
        background-size: 22px 22px, 260px 260px, auto, auto, auto;
        background-repeat: repeat, repeat, no-repeat, no-repeat, no-repeat;
        background-attachment: fixed;
      }

      /* 二次元音符交互指针 */
      #theme-hexo a,
      #theme-hexo button,
      #theme-hexo .cursor-pointer,
      #theme-hexo [role='button'] {
        cursor: url('/tianyi/cursor-pointer.svg') 8 6, pointer;
      }

      /* 萌系标题字体 */
      #theme-hexo .tianyi-hero-title,
      #theme-hexo .tianyi-logo-text,
      #theme-hexo .tianyi-author-name,
      #theme-hexo .tianyi-candy-nav-btn,
      #theme-hexo .tianyi-hero-badge {
        font-family: var(--tianyi-font-display) !important;
      }

      /* 全屏轻盈飘落樱花花瓣与天依蓝音符 Canvas */
      .tianyi-falling-canvas {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 6;
      }

      /* 顶部二次元糖果玻璃导航栏 */
      #theme-hexo #sticky-nav {
        backdrop-filter: blur(16px) saturate(165%);
        -webkit-backdrop-filter: blur(16px) saturate(165%);
        border-bottom: 2px solid rgba(102, 204, 255, 0.36);
        box-shadow: 0 6px 24px rgba(44, 166, 240, 0.12);
        transition: background-color 280ms ease, border-color 280ms ease, box-shadow 280ms ease;
      }

      #theme-hexo #sticky-nav.bg-white {
        background-color: rgba(255, 255, 255, 0.82) !important;
      }

      .dark #theme-hexo #sticky-nav.dark\:bg-hexo-black-gray {
        background-color: rgba(10, 19, 36, 0.84) !important;
        border-bottom-color: rgba(102, 204, 255, 0.28);
      }

      /* 二次元 Cel-shaded 漫画分镜质感卡片 */
      #theme-hexo #blog-post-card,
      #theme-hexo .card,
      #theme-hexo #announcement-wrapper,
      #theme-hexo .article,
      #theme-hexo #article-wrapper {
        background-color: var(--hexo-color-card) !important;
        border: 2px solid var(--hexo-color-border) !important;
        backdrop-filter: blur(14px) saturate(150%);
        -webkit-backdrop-filter: blur(14px) saturate(150%);
        border-radius: 1.15rem !important;
        box-shadow:
          0 10px 26px rgba(44, 166, 240, 0.10),
          5px 5px 0 rgba(102, 204, 255, 0.24);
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
        background-size: 190px 130px;
      }

      .dark #theme-hexo #blog-post-card,
      .dark #theme-hexo .card,
      .dark #theme-hexo #announcement-wrapper,
      .dark #theme-hexo .article,
      .dark #theme-hexo #article-wrapper {
        box-shadow:
          0 12px 30px rgba(0, 0, 0, 0.44),
          5px 5px 0 rgba(102, 204, 255, 0.16);
      }

      #theme-hexo #blog-post-card:hover {
        transform: translateY(-5px);
        border-color: rgba(102, 204, 255, 0.92) !important;
        box-shadow:
          0 16px 34px rgba(102, 204, 255, 0.26),
          6px 6px 0 rgba(255, 136, 186, 0.38);
      }

      .dark #theme-hexo #blog-post-card:hover {
        border-color: rgba(102, 204, 255, 0.85) !important;
        box-shadow:
          0 16px 36px rgba(102, 204, 255, 0.24),
          6px 6px 0 rgba(255, 136, 186, 0.32);
      }

      /* 扒边探头 Q 版洛天依萌系律动 */
      .tianyi-chibi-peek {
        animation: tianyi-chibi-bob 3.6s ease-in-out infinite;
        transform-origin: bottom center;
      }

      @keyframes tianyi-chibi-bob {
        0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
        50% { transform: translateY(-4px) rotate(2deg); }
      }

      /* Hero 顶部滚动二次元应援弹幕 */
      #theme-hexo .tianyi-danmaku-track {
        display: flex;
        width: max-content;
        gap: 2.8rem;
        white-space: nowrap;
        will-change: transform;
      }

      #theme-hexo .tianyi-danmaku-row-1 {
        animation: tianyi-dm-move 34s linear infinite;
      }

      #theme-hexo .tianyi-danmaku-row-2 {
        animation: tianyi-dm-move 42s linear infinite;
        animation-delay: -14s;
      }

      #theme-hexo .tianyi-danmaku-row-3 {
        animation: tianyi-dm-move 38s linear infinite;
        animation-delay: -24s;
      }

      @keyframes tianyi-dm-move {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }

      #theme-hexo .tianyi-danmaku-item {
        font-family: var(--tianyi-font-display);
        font-size: 0.92rem;
        letter-spacing: 0.04em;
        padding: 0.16rem 0.72rem;
        border-radius: 9999px;
        background: rgba(8, 22, 42, 0.34);
        backdrop-filter: blur(4px);
        text-shadow:
          0 1px 4px rgba(5, 16, 32, 0.9),
          0 0 10px rgba(102, 204, 255, 0.45);
      }

      #theme-hexo .tianyi-dm-blue {
        color: #9EE3FF;
        border: 1px solid rgba(102, 204, 255, 0.45);
      }

      #theme-hexo .tianyi-dm-pink {
        color: #FFC1DC;
        border: 1px solid rgba(255, 136, 186, 0.45);
      }

      #theme-hexo .tianyi-dm-jade {
        color: #9BF8E7;
        border: 1px solid rgba(78, 217, 194, 0.45);
      }

      #theme-hexo .tianyi-dm-white {
        color: #FFFFFF;
        border: 1px solid rgba(255, 255, 255, 0.35);
      }

      /* Hero 左侧透明全身洛天依立绘与舞台光环 */
      #theme-hexo .tianyi-hero-standee-wrap {
        position: absolute;
      }

      #theme-hexo .tianyi-standee-halo {
        position: absolute;
        bottom: 6px;
        left: 50%;
        transform: translateX(-50%);
        width: 210px;
        height: 48px;
        border-radius: 9999px;
        background: radial-gradient(
          ellipse at center,
          rgba(102, 204, 255, 0.65) 0%,
          rgba(255, 136, 186, 0.25) 55%,
          transparent 75%
        );
        filter: blur(10px);
      }

      #theme-hexo .tianyi-hero-standee {
        filter:
          drop-shadow(0 0 2px rgba(255, 255, 255, 0.85))
          drop-shadow(0 12px 28px rgba(102, 204, 255, 0.55));
        animation: tianyi-standee-float 5.2s ease-in-out infinite;
      }

      @keyframes tianyi-standee-float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }

      /* Hero 应援徽章、动漫大标题与 Galgame 对话条 */
      #theme-hexo .tianyi-hero-badge {
        background: linear-gradient(
          135deg,
          rgba(102, 204, 255, 0.36),
          rgba(255, 136, 186, 0.28)
        );
        border: 2px solid rgba(255, 255, 255, 0.72);
        color: #ffffff;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow:
          0 8px 24px rgba(102, 204, 255, 0.35),
          4px 4px 0 rgba(102, 204, 255, 0.45);
      }

      #theme-hexo .tianyi-hero-title {
        background: linear-gradient(180deg, #ffffff 10%, #c9f0ff 62%, #66ccff 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter:
          drop-shadow(0 3px 0 rgba(16, 62, 108, 0.78))
          drop-shadow(0 8px 22px rgba(102, 204, 255, 0.65));
      }

      #theme-hexo .tianyi-galgame-subtitle {
        background: rgba(10, 26, 48, 0.58);
        border: 2px solid rgba(102, 204, 255, 0.72);
        color: #f4fbff;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        box-shadow:
          0 8px 24px rgba(8, 22, 42, 0.38),
          4px 4px 0 rgba(255, 136, 186, 0.42);
      }

      #theme-hexo .tianyi-scroll-pill {
        background: rgba(10, 26, 48, 0.56);
        border: 1.5px solid rgba(102, 204, 255, 0.72);
        box-shadow: 0 6px 18px rgba(102, 204, 255, 0.38);
        backdrop-filter: blur(8px);
      }

      /* 首页二次元糖果胶囊大按钮 */
      #theme-hexo .tianyi-candy-nav-btn {
        color: #ffffff !important;
        border: 2px solid rgba(255, 255, 255, 0.8);
        background: linear-gradient(135deg, rgba(16, 40, 72, 0.68), rgba(44, 166, 240, 0.52));
        backdrop-filter: blur(10px);
        box-shadow:
          0 8px 22px rgba(8, 22, 42, 0.32),
          4px 4px 0 rgba(102, 204, 255, 0.65);
        transition: all 220ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      #theme-hexo .tianyi-candy-nav-btn:hover {
        color: #ffffff !important;
        background: linear-gradient(135deg, #66CCFF 0%, #2CA6F0 55%, #FF88BA 100%) !important;
        border-color: #ffffff;
        box-shadow:
          0 12px 26px rgba(102, 204, 255, 0.52),
          5px 5px 0 rgba(255, 136, 186, 0.65);
        transform: translateY(-3px) scale(1.04);
      }

      /* Hero 动态波浪 */
      #theme-hexo .tianyi-waves-wrap {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 12;
        line-height: 0;
      }

      #theme-hexo .tianyi-waves {
        width: 100%;
        height: 54px;
      }

      @media (min-width: 768px) {
        #theme-hexo .tianyi-waves {
          height: 82px;
        }
      }

      #theme-hexo .tianyi-parallax > use {
        animation: tianyi-wave-move 22s cubic-bezier(0.55, 0.5, 0.45, 0.5) infinite;
      }

      #theme-hexo .tianyi-wave-1 {
        fill: rgba(102, 204, 255, 0.34);
        animation-delay: -2s;
        animation-duration: 9s;
      }

      #theme-hexo .tianyi-wave-2 {
        fill: rgba(255, 158, 199, 0.24);
        animation-delay: -3s;
        animation-duration: 13s;
      }

      #theme-hexo .tianyi-wave-3 {
        fill: rgba(102, 204, 255, 0.52);
        animation-delay: -4s;
        animation-duration: 16s;
      }

      #theme-hexo .tianyi-wave-4 {
        fill: var(--tianyi-wave-base);
        animation-delay: -5s;
        animation-duration: 21s;
      }

      @keyframes tianyi-wave-move {
        0% { transform: translate3d(-90px, 0, 0); }
        100% { transform: translate3d(85px, 0, 0); }
      }

      /* 侧边栏二次元角色档案卡头像光环与属性标签 */
      #theme-hexo .tianyi-avatar-ring {
        padding: 4px;
        border-radius: 9999px;
        background: linear-gradient(135deg, #66CCFF 0%, #FF88BA 52%, #4ED9C2 100%);
        box-shadow: 0 8px 24px rgba(102, 204, 255, 0.48);
        transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease;
      }

      #theme-hexo .tianyi-avatar-ring:hover {
        transform: scale(1.06) rotate(4deg);
        box-shadow: 0 12px 30px rgba(255, 136, 186, 0.5);
      }

      #theme-hexo .tianyi-avatar-img {
        border: 3px solid #ffffff;
        background: #ffffff;
      }

      .dark #theme-hexo .tianyi-avatar-img {
        border-color: #0f1c30;
      }

      #theme-hexo .tianyi-author-name {
        color: var(--hexo-color-title);
        letter-spacing: 0.04em;
      }

      #theme-hexo .tianyi-profile-pill {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.18rem 0.65rem;
        border-radius: 9999px;
        font-size: 0.7rem;
        font-weight: 700;
        color: #167FC2;
        background: rgba(102, 204, 255, 0.18);
        border: 1.5px solid rgba(102, 204, 255, 0.55);
      }

      #theme-hexo .tianyi-pill-pink {
        color: #D84A8B;
        background: rgba(255, 136, 186, 0.16);
        border-color: rgba(255, 136, 186, 0.52);
      }

      #theme-hexo .tianyi-pill-jade {
        color: #1B9E89;
        background: rgba(78, 217, 194, 0.16);
        border-color: rgba(78, 217, 194, 0.52);
      }

      .dark #theme-hexo .tianyi-profile-pill {
        color: #9EE3FF;
        background: rgba(102, 204, 255, 0.16);
      }

      .dark #theme-hexo .tianyi-pill-pink {
        color: #FFB4D4;
        background: rgba(255, 136, 186, 0.16);
      }

      .dark #theme-hexo .tianyi-pill-jade {
        color: #8EF7E6;
        background: rgba(78, 217, 194, 0.16);
      }

      /* 侧栏三格二次元统计卡片 */
      #theme-hexo .tianyi-stat-tile {
        border: 1.5px solid transparent;
        transition: transform 200ms ease, box-shadow 200ms ease;
      }

      #theme-hexo .tianyi-stat-tile:hover {
        transform: translateY(-2px) scale(1.03);
      }

      #theme-hexo .tianyi-stat-blue {
        background: rgba(102, 204, 255, 0.15);
        border-color: rgba(102, 204, 255, 0.42);
        color: #167FC2;
      }

      #theme-hexo .tianyi-stat-pink {
        background: rgba(255, 136, 186, 0.14);
        border-color: rgba(255, 136, 186, 0.4);
        color: #D84A8B;
      }

      #theme-hexo .tianyi-stat-jade {
        background: rgba(78, 217, 194, 0.14);
        border-color: rgba(78, 217, 194, 0.4);
        color: #1B9E89;
      }

      .dark #theme-hexo .tianyi-stat-blue { color: #8CE0FF; }
      .dark #theme-hexo .tianyi-stat-pink { color: #FFB4D4; }
      .dark #theme-hexo .tianyi-stat-jade { color: #8EF7E6; }

      /* 侧栏洛天依歌词签 & 应援按钮 */
      #theme-hexo .tianyi-lyric-box {
        background: linear-gradient(135deg, rgba(102, 204, 255, 0.12), rgba(255, 136, 186, 0.08));
        border: 1.5px dashed rgba(102, 204, 255, 0.55);
      }

      #theme-hexo .tianyi-anime-btn-primary {
        color: #ffffff;
        background: linear-gradient(135deg, #66CCFF 0%, #2CA6F0 65%, #4ED9C2 100%);
        border: 1.5px solid #ffffff;
        box-shadow: 0 4px 14px rgba(102, 204, 255, 0.42), 2px 2px 0 rgba(44, 166, 240, 0.35);
        transition: all 180ms ease;
      }

      #theme-hexo .tianyi-anime-btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(102, 204, 255, 0.55), 3px 3px 0 rgba(255, 136, 186, 0.45);
      }

      #theme-hexo .tianyi-anime-btn-ghost {
        color: #167FC2;
        background: rgba(102, 204, 255, 0.14);
        border: 1.5px solid rgba(102, 204, 255, 0.52);
        transition: all 180ms ease;
      }

      .dark #theme-hexo .tianyi-anime-btn-ghost {
        color: #9EE3FF;
      }

      #theme-hexo .tianyi-anime-btn-ghost:hover {
        background: rgba(102, 204, 255, 0.28);
        transform: translateY(-2px);
      }

      /* 文章卡片萌系分类徽章与戳我阅读按钮 */
      #theme-hexo .tianyi-category-pill {
        color: #167FC2;
        background: linear-gradient(135deg, rgba(102, 204, 255, 0.22), rgba(78, 217, 194, 0.16));
        border: 1.5px solid rgba(102, 204, 255, 0.52);
      }

      .dark #theme-hexo .tianyi-category-pill {
        color: #9EE3FF;
      }

      #theme-hexo .tianyi-read-more-pill {
        color: #ffffff !important;
        background: linear-gradient(135deg, #66CCFF, #2CA6F0);
        border: 1.5px solid rgba(255, 255, 255, 0.75);
        box-shadow: 2px 2px 0 rgba(255, 136, 186, 0.45);
        transition: transform 180ms ease, box-shadow 180ms ease;
      }

      #theme-hexo .tianyi-read-more-pill:hover {
        transform: translateY(-1px) scale(1.05);
        background: linear-gradient(135deg, #FF88BA, #66CCFF);
        box-shadow: 3px 3px 0 rgba(102, 204, 255, 0.55);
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
        50% { opacity: 1; transform: scale(1.2); }
      }

      /* Vocaloid 声波律动指示条 */
      .tianyi-eq-bar {
        display: inline-block;
        width: 2.5px;
        border-radius: 9999px;
        background: linear-gradient(180deg, #FF9EC7, #66CCFF);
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
        color: rgba(174, 234, 255, 0.8);
        font-size: 1.4rem;
        text-shadow: 0 0 14px rgba(102, 204, 255, 0.85);
        animation: tianyi-float-drift 7.2s ease-in-out infinite;
      }

      #theme-hexo .tianyi-floater-1 { top: 24%; left: 16%; font-size: 1.75rem; animation-delay: 0s; }
      #theme-hexo .tianyi-floater-2 { top: 30%; right: 14%; font-size: 1.55rem; animation-delay: -1.8s; color: rgba(255, 182, 213, 0.88); }
      #theme-hexo .tianyi-floater-3 { bottom: 26%; left: 26%; font-size: 1.25rem; animation-delay: -3.2s; }
      #theme-hexo .tianyi-floater-4 { bottom: 28%; right: 17%; font-size: 1.65rem; animation-delay: -4.5s; }
      #theme-hexo .tianyi-floater-5 { top: 46%; right: 9%; font-size: 1.3rem; animation-delay: -2.4s; color: rgba(255, 158, 199, 0.9); }
      #theme-hexo .tianyi-floater-6 { top: 54%; right: 20%; animation-delay: -5.1s; }

      @keyframes tianyi-float-drift {
        0%, 100% { transform: translateY(0px) rotate(-4deg); opacity: 0.58; }
        50% { transform: translateY(-16px) rotate(7deg); opacity: 0.98; }
      }

      /* 顶部流光音律进度条与奔跑唱歌天依头像 */
      .tianyi-top-progress-track {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        z-index: 60;
        pointer-events: none;
        background: rgba(102, 204, 255, 0.18);
      }

      .tianyi-top-progress-bar {
        position: relative;
        height: 100%;
        background: linear-gradient(90deg, #66CCFF 0%, #FF88BA 55%, #4ED9C2 100%);
        box-shadow: 0 0 12px rgba(102, 204, 255, 0.85);
        transition: width 80ms linear;
      }

      .tianyi-progress-runner {
        position: absolute;
        right: -10px;
        top: -8px;
        display: inline-flex;
      }

      /* 点击音符爱心粒子 + 天依蓝水波纹特效 */
      .tianyi-click-ripple {
        position: fixed;
        z-index: 9998;
        pointer-events: none;
        width: 14px;
        height: 14px;
        border-radius: 9999px;
        border: 2px solid #66CCFF;
        box-shadow: 0 0 10px rgba(255, 136, 186, 0.65);
        transform: translate(-50%, -50%) scale(0.4);
        animation: tianyi-ripple-expand 600ms ease-out forwards;
      }

      @keyframes tianyi-ripple-expand {
        0% {
          opacity: 0.9;
          transform: translate(-50%, -50%) scale(0.4);
        }
        100% {
          opacity: 0;
          transform: translate(-50%, -50%) scale(4.2);
        }
      }

      .tianyi-click-particle {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        user-select: none;
        font-family: var(--tianyi-font-display);
        font-weight: 800;
        text-shadow: 0 0 10px rgba(102, 204, 255, 0.65);
        animation: tianyi-particle-burst 840ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes tianyi-particle-burst {
        0% {
          opacity: 1;
          transform: translate(-50%, -50%) scale(0.7) rotate(0deg);
        }
        100% {
          opacity: 0;
          transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.3) rotate(var(--rot));
        }
      }

      /* 目录阅读进度条、版权印章卡、标签、页脚徽章 */
      #theme-hexo .tianyi-toc-progress {
        background: linear-gradient(90deg, #66CCFF, #FF88BA, #4ED9C2);
      }

      #theme-hexo .tianyi-copyright-card {
        background-color: rgba(230, 247, 255, 0.72);
      }

      .dark #theme-hexo .tianyi-copyright-card {
        background-color: rgba(15, 28, 48, 0.8);
      }

      #theme-hexo .tianyi-tag-pill {
        border: 1.5px solid rgba(102, 204, 255, 0.45);
      }

      #theme-hexo .tianyi-footer-badge {
        color: #167FC2;
        background: linear-gradient(135deg, rgba(102, 204, 255, 0.18), rgba(255, 136, 186, 0.14));
        border: 1.5px solid rgba(102, 204, 255, 0.45);
      }

      .dark #theme-hexo .tianyi-footer-badge {
        color: #9EE3FF;
        background: rgba(102, 204, 255, 0.14);
        border-color: rgba(102, 204, 255, 0.35);
      }

      /* 洛天依右下角固定悬浮看板娘舞台与 Galgame 气泡 */
      .tianyi-live2d-stage {
        padding-top: 3.6rem;
      }

      .tianyi-live2d-bubble {
        position: absolute;
        top: 0;
        right: 4px;
        width: 244px;
        padding: 0.56rem 0.88rem;
        border-radius: 1rem;
        font-size: 0.76rem;
        line-height: 1.48;
        color: #15324B;
        background: rgba(255, 255, 255, 0.96);
        border: 2px solid #66CCFF;
        box-shadow:
          0 10px 24px rgba(102, 204, 255, 0.3),
          4px 4px 0 rgba(255, 136, 186, 0.38);
        backdrop-filter: blur(10px);
        text-align: left;
        z-index: 25;
      }

      .dark .tianyi-live2d-bubble {
        color: #EBF8FF;
        background: rgba(15, 28, 48, 0.96);
        border-color: #66CCFF;
        box-shadow:
          0 10px 26px rgba(0, 0, 0, 0.48),
          4px 4px 0 rgba(102, 204, 255, 0.28);
      }

      .tianyi-live2d-tag {
        display: inline-block;
        padding: 0.05rem 0.5rem;
        border-radius: 9999px;
        font-size: 0.68rem;
        font-weight: 700;
        color: #ffffff;
        background: linear-gradient(135deg, #66CCFF, #2CA6F0);
      }

      .tianyi-live2d-bar {
        margin-top: -12px;
        color: #15324B;
        background: rgba(255, 255, 255, 0.92);
        border: 2px solid rgba(102, 204, 255, 0.72);
        box-shadow: 0 6px 20px rgba(102, 204, 255, 0.28), 3px 3px 0 rgba(255, 136, 186, 0.32);
        backdrop-filter: blur(10px);
      }

      .dark .tianyi-live2d-bar {
        color: #EBF8FF;
        background: rgba(15, 28, 48, 0.92);
        border-color: rgba(102, 204, 255, 0.55);
      }

      .tianyi-live2d-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: linear-gradient(135deg, #66CCFF, #FF88BA);
        box-shadow: 0 0 8px #66CCFF;
      }

      .tianyi-live2d-btn {
        width: 21px;
        height: 21px;
        border-radius: 9999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: rgba(102, 204, 255, 0.2);
        color: #167FC2;
        transition: all 180ms ease;
      }

      .dark .tianyi-live2d-btn {
        color: #9EE3FF;
      }

      .tianyi-live2d-btn:hover {
        background: #66CCFF;
        color: #ffffff;
      }

      .tianyi-live2d-restore {
        color: #ffffff;
        background: linear-gradient(135deg, #66CCFF, #2CA6F0);
        border: 2px solid #ffffff;
        box-shadow: 0 8px 22px rgba(44, 166, 240, 0.42), 3px 3px 0 rgba(255, 136, 186, 0.5);
        transition: transform 200ms ease, box-shadow 200ms ease;
      }

      .tianyi-live2d-restore:hover {
        transform: translateY(-2px) scale(1.04);
      }

      @media (prefers-reduced-motion: reduce) {
        #theme-hexo .tianyi-parallax > use,
        #theme-hexo .tianyi-hero-floater,
        #theme-hexo .tianyi-avatar-knot,
        #theme-hexo .tianyi-avatar-star,
        #theme-hexo .tianyi-danmaku-track,
        #theme-hexo .tianyi-hero-standee,
        .tianyi-chibi-peek,
        .tianyi-eq-bar {
          animation: none !important;
        }
      }

      /* 菜单下划线粉蓝渐变动画 */
      #theme-hexo .menu-link {
        text-decoration: none;
        background-image: linear-gradient(90deg, #66CCFF, #FF88BA, #4ED9C2);
        background-repeat: no-repeat;
        background-position: bottom center;
        background-size: 0 2.5px;
        transition: background-size 220ms ease-in-out, color 180ms ease;
      }

      #theme-hexo .menu-link:hover {
        background-size: 100% 2.5px;
        color: var(--theme-color);
      }

      /* 全站替换原 Indigo 紫为天依蓝 */
      #theme-hexo .hover\:bg-indigo-400:hover,
      #theme-hexo .hover\:bg-indigo-500:hover,
      #theme-hexo .hover\:bg-indigo-600:hover,
      .dark #theme-hexo .dark\:hover\:bg-indigo-400:hover,
      .dark #theme-hexo .dark\:hover\:bg-indigo-500:hover,
      .dark #theme-hexo .dark\:hover\:bg-indigo-600:hover,
      #theme-hexo .hover\:bg-blue-600:hover {
        background: linear-gradient(135deg, #66CCFF, #2CA6F0) !important;
      }

      #theme-hexo .text-indigo-400,
      #theme-hexo .text-indigo-500,
      #theme-hexo .text-indigo-600,
      #theme-hexo .text-indigo-700,
      #theme-hexo .text-indigo-800,
      .dark #theme-hexo .dark\:text-indigo-400,
      #theme-hexo a[class*='hover:text-indigo-']:hover,
      .dark #theme-hexo a[class*='dark:hover:text-indigo-']:hover,
      #theme-hexo div[class*='hover:text-indigo-']:hover,
      .dark #theme-hexo div[class*='dark:hover:text-indigo-']:hover,
      #theme-hexo i[class*='hover:text-indigo-']:hover,
      .dark #theme-hexo i[class*='dark:hover:text-indigo-']:hover {
        color: var(--theme-color) !important;
      }

      #theme-hexo .border-indigo-400,
      #theme-hexo .border-indigo-500,
      #theme-hexo .border-indigo-800,
      .dark #theme-hexo .dark\:border-indigo-400,
      #theme-hexo li[class*='hover:border-indigo-500']:hover,
      .dark #theme-hexo li[class*='dark:hover:border-indigo-300']:hover {
        border-color: var(--theme-color) !important;
      }

      #theme-hexo .bg-indigo-500,
      .dark #theme-hexo .dark\:bg-indigo-500,
      #theme-hexo .bg-indigo-600 {
        background-color: var(--theme-color) !important;
      }

      /* 右下角悬浮按钮天依蓝糖果胶囊 */
      #theme-hexo .tianyi-float-area {
        background: linear-gradient(160deg, #66CCFF, #2CA6F0) !important;
        box-shadow: 0 10px 24px rgba(44, 166, 240, 0.36), 3px 3px 0 rgba(255, 136, 186, 0.45);
        border: 2px solid rgba(255, 255, 255, 0.78);
        backdrop-filter: blur(10px);
      }

      .dark #theme-hexo .tianyi-float-area {
        background: rgba(15, 28, 48, 0.92) !important;
        border-color: rgba(102, 204, 255, 0.65);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.48);
      }

      /* 目录项样式 */
      .dark #theme-hexo .catalog-item {
        color: #C8DFEF !important;
        border-color: rgba(102, 204, 255, 0.25) !important;
      }

      .dark #theme-hexo .catalog-item:hover,
      .dark #theme-hexo .catalog-item.font-bold {
        color: #66CCFF !important;
        border-color: #66CCFF !important;
      }

      /* 文章正文 Notion 排版二次元精调 */
      #theme-hexo .notion-h1,
      #theme-hexo .notion-h2 {
        border-left: 5px solid #66CCFF;
        padding-left: 0.75rem;
        border-radius: 3px;
      }

      #theme-hexo .notion-quote {
        border-left: 4px solid #66CCFF !important;
        background: linear-gradient(135deg, rgba(102, 204, 255, 0.1), rgba(255, 136, 186, 0.06));
        border-radius: 0 0.85rem 0.85rem 0;
        padding: 0.78rem 1rem !important;
      }

      #theme-hexo .notion-inline-code {
        color: #167FC2 !important;
        background: rgba(102, 204, 255, 0.18) !important;
        border-radius: 0.4rem;
        padding: 0.12rem 0.4rem;
      }

      .dark #theme-hexo .notion-inline-code {
        color: #8BE0FF !important;
        background: rgba(102, 204, 255, 0.2) !important;
      }

      #theme-hexo .notion-code {
        border-radius: 0.95rem !important;
        border: 2px solid rgba(102, 204, 255, 0.35);
        box-shadow: 0 8px 24px rgba(15, 35, 58, 0.08);
      }

      #theme-hexo .notion-link {
        color: var(--theme-color);
        border-bottom-color: rgba(102, 204, 255, 0.6);
      }

      /* 头图渐变遮罩 */
      #theme-hexo .header-cover::before {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(8, 22, 42, 0.52) 0%,
          rgba(16, 44, 74, 0.24) 26%,
          rgba(102, 204, 255, 0.08) 54%,
          rgba(12, 32, 56, 0.32) 82%,
          rgba(8, 17, 31, 0.62) 100%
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

      /* 页脚二次元美化 */
      #theme-hexo .tianyi-footer {
        background: rgba(255, 255, 255, 0.84);
        border-top: 2px solid rgba(102, 204, 255, 0.48);
        color: #466580;
        backdrop-filter: blur(12px);
      }

      .dark #theme-hexo .tianyi-footer {
        background: rgba(10, 19, 36, 0.88);
        border-top-color: rgba(102, 204, 255, 0.32);
        color: #9BBAD2;
      }

      /* APlayer 音乐播放器二次元天依蓝皮肤 */
      .aplayer {
        border-radius: 1rem !important;
        border: 2px solid rgba(102, 204, 255, 0.65) !important;
        box-shadow: 0 8px 26px rgba(102, 204, 255, 0.28) !important;
        overflow: hidden;
      }

      .aplayer .aplayer-played,
      .aplayer .aplayer-thumb,
      .aplayer .aplayer-volume {
        background: linear-gradient(90deg, #66CCFF, #FF88BA) !important;
      }

      .dark .aplayer {
        background: rgba(15, 28, 48, 0.94) !important;
        color: #EBF8FF !important;
      }

      .dark .aplayer .aplayer-info,
      .dark .aplayer .aplayer-list {
        background: transparent !important;
        border-color: rgba(102, 204, 255, 0.2) !important;
      }

      .dark .aplayer .aplayer-list ol li {
        border-top-color: rgba(102, 204, 255, 0.16) !important;
        color: #C8DFEF !important;
      }

      .dark .aplayer .aplayer-list ol li:hover,
      .dark .aplayer .aplayer-list ol li.aplayer-list-light {
        background: rgba(102, 204, 255, 0.2) !important;
      }

      /* Gitalk 评论区 */
      .gt-container .gt-btn {
        background: linear-gradient(135deg, #66CCFF, #2CA6F0) !important;
        border-color: #66CCFF !important;
        border-radius: 9999px !important;
      }

      .gt-container a,
      .gt-container .gt-header-controls-tip {
        color: #2CA6F0 !important;
      }

      .dark .gt-container .gt-header-textarea,
      .dark .gt-container .gt-comment-content {
        background: rgba(15, 28, 48, 0.88) !important;
        color: #EBF8FF !important;
        border-color: rgba(102, 204, 255, 0.3) !important;
      }

      .tk-footer {
        opacity: 0;
      }

      ::selection {
        background: rgba(102, 204, 255, 0.38);
        color: inherit;
      }

      ::-webkit-scrollbar {
        width: 7px;
        height: 7px;
      }

      ::-webkit-scrollbar-track {
        background: transparent;
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #66CCFF, #FF88BA, #4ED9C2);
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
