import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  ChevronDown,
  Layers3,
  Mail,
  MapPin,
  PenTool,
  Shapes,
  Sparkles,
  WandSparkles,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

function SpotlightCard({ as: Component = 'div', children, className = '' }) {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <Component className={`spotlight-card ${className}`} onPointerMove={handlePointerMove}>
      {children}
    </Component>
  );
}

function HeroTitle() {
  return (
    <h1 className="hero-title js-hero-title">
      {['AIGC', '技术总监', '视觉生产架构师'].map((line, index) => (
        <span className="title-mask" key={line}>
          <span
          className={`title-inner ${index === 1 ? 'outline-line' : 'solid-line'}`}
          key={line}
        >
          {line}
          </span>
        </span>
      ))}
    </h1>
  );
}

function ProjectCard({ project, index }) {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -5;
    const rotateY = ((x / rect.width) - 0.5) * 7;

    event.currentTarget.style.setProperty('--mx', `${x}px`);
    event.currentTarget.style.setProperty('--my', `${y}px`);
    event.currentTarget.style.setProperty('--rx', `${rotateX}deg`);
    event.currentTarget.style.setProperty('--ry', `${rotateY}deg`);
  };

  const handlePointerLeave = (event) => {
    event.currentTarget.style.setProperty('--rx', '0deg');
    event.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <article
      className="project-card js-stagger-card"
      key={project.title}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="media-reveal">
        <img src={project.image} alt={`${project.title}封面图`} />
      </div>
      <div className="project-meta">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{project.type}</span>
        <span>{project.year}</span>
      </div>
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
      </div>
    </article>
  );
}

const profile = {
  name: '暗瓦',
  title: '腓利比传媒公司 · 技术总监',
  location: '中国 / 腓利比传媒公司',
  email: '邮箱：待补充',
  phone: '微信 / 电话：待补充',
  intro:
    '现任腓利比传媒公司技术总监，负责公司 AIGC 生产管线的规划、搭建与持续优化。工作重点覆盖 AI 技术战略、渲染集群、标准化产出流程与技术团队培养，帮助内容制作实现降本、提质、增效。',
  stats: [
    { value: '4.2倍', label: '批量物料产出效率提升' },
    { value: '40%', label: '月均云渲染成本降低' },
    { value: '200+', label: '日均高质量物料产出' },
    { value: '10秒内', label: '高峰排队出图时间' },
  ],
};

const projects = [
  {
    title: '全自动 AIGC 批量化物料系统',
    type: '主导 / 架构师',
    year: '2025',
    image: '/assets/project-01.jpg',
    summary: '覆盖图片生成、动态化与自动剪辑全链路，日均产出 200+ 条高质量物料，较外包模式年节省成本约 30 万元。',
  },
  {
    title: '虚拟场景 AI 实时换景方案',
    type: '技术负责人',
    year: '2024',
    image: '/assets/project-02.jpg',
    summary: '打通 ComfyUI 与 Unreal Engine 5 实时接口，拍摄现场即可预览 AI 背景替换效果，将后期周期缩短 60%。',
  },
  {
    title: '多机协作渲染集群部署',
    type: '技术总监',
    year: '2023',
    image: '/assets/project-03.jpg',
    summary: '完成公司 GPU 集群从零搭建到稳定运营，将平均 3 分钟的排队出图压缩至 10 秒内，解决高峰期算力瓶颈。',
  },
  {
    title: 'AI 批量生成动态物料流水线系统',
    type: '年度最佳技术架构奖',
    year: '2025',
    image: '/assets/project-04.jpg',
    summary: '建立“文生图、图生视频、自动粗剪”的全自动批处理链路，获得中国 AIGC 应用技术峰会年度最佳技术架构奖。',
  },
];

const recognitions = [
  {
    year: '2025',
    title: '中国 AIGC 应用技术峰会年度最佳技术架构奖',
    detail: '项目：AI 批量生成动态物料流水线系统',
  },
  {
    year: '2024',
    title: '华东数字视听产业孵化器技术转化创新金奖',
    detail: '项目：虚拟制片场景 AI 实时生成方案',
  },
  {
    year: '2023',
    title: 'AIGC 工程实践者联盟最佳自动化管线设计奖',
    detail: '项目：高并发 AI 渲染农场调度系统',
  },
];

const career = [
  {
    time: '2023 年至今',
    title: '腓利比传媒公司 · 技术总监',
    detail: '管理算法、技术美术与运维团队，制定年度技术路线图，统筹算力预算，并将技术能力转化为可交付方案。',
  },
  {
    time: '2020 年至 2023 年',
    title: '视效技术主管',
    detail: '负责大型商业影像的后期合成、调色与技术管理，形成传统视觉质量把控经验，为 AIGC 转型建立审美基准。',
  },
];

const strengths = [
  {
    icon: Sparkles,
    title: '全栈管线架构',
    text: '熟悉 ComfyUI 高阶节点定制、LoRA 融合训练与 ControlNet 组合应用，能搭建从文本到成片的工业化流程。',
  },
  {
    icon: Layers3,
    title: 'GPU 集群管理',
    text: '具备私有化渲染农场搭建、负载均衡调度、故障自动恢复与成本优化经验。',
  },
  {
    icon: PenTool,
    title: '动态化品控体系',
    text: '建立“生成、动态化、审校”的内部质量指纹库，稳定风格一致性，降低 AI 画面漂移风险。',
  },
  {
    icon: BrainCircuit,
    title: '传统与 AI 整合',
    text: '将 DaVinci Resolve、After Effects 等后期工具与 AI 素材生产衔接，形成预演加精修的混合工作流。',
  },
  {
    icon: Shapes,
    title: '团队与标准化',
    text: '搭建内部培训体系和操作 SOP，帮助零基础成员快速成长为可独立产出的技术执行者。',
  },
  {
    icon: BadgeCheck,
    title: '技术转化落地',
    text: '能把技术参数转译为制片、客户和创意团队都能理解的交付方案，保障项目按质按期推进。',
  },
];

const navItems = [
  { label: '履历', href: '#profile' },
  { label: '项目', href: '#work' },
  { label: '能力', href: '#strength' },
  { label: '联系', href: '#contact' },
];

function Header() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label="返回首页">
        <span>AW</span>
      </a>
      <nav className="nav-links" aria-label="主导航">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">
        <Mail size={16} />
        联系我
      </a>
    </header>
  );
}

function Hero() {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--hero-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--hero-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section className="hero" id="top" onPointerMove={handlePointerMove}>
      <video
        className="hero-video"
        src="/assets/hero-custom-bg.mp4"
        poster="/assets/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={(event) => {
          event.currentTarget.play().catch(() => {});
        }}
      />
      <div className="hero-scrim" />
      <Header />
      <div className="hero-inner shell">
        <p className="eyebrow js-hero-kicker">作品集 2026 / AIGC 生产管线 / 技术架构</p>
        <HeroTitle />
        <div className="hero-bottom js-hero-bottom">
          <p>
            以 AIGC 工程化能力、传统视效审美与品牌内容交付经验，搭建可复制、可扩展、可稳定产出的影像生产系统。
          </p>
          <a className="primary-link" href="#work">
            查看精选项目
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <a className="scroll-cue" href="#profile" aria-label="滚动到个人履历">
        <ChevronDown size={22} />
      </a>
    </section>
  );
}

function ProfileSection() {
  return (
    <section className="section profile-section js-motion-section" id="profile">
      <div className="shell profile-stage js-section-stage">
        <div className="profile-stage-grid" aria-hidden="true" />
        <div className="section-word profile-word js-section-word">PROFILE</div>
        <div className="profile-portrait">
          <img src="/assets/anwa-profile-scene.jpg" alt="暗瓦个人形象照" />
        </div>
        <SpotlightCard className="profile-metric-card js-stagger-card">
          <span>核心成果</span>
          <div className="metric-wave" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <strong>4.2倍</strong>
          <p>批量物料产出效率提升</p>
        </SpotlightCard>
        <div className="profile-copy">
          <div className="section-kicker js-section-kicker">
            <span>01</span>
            <span>个人履历</span>
          </div>
          <p className="eyebrow">关于暗瓦</p>
          <h2 className="js-section-title">
            {profile.name}
            <span>AIGC</span>
            <span>技术总监</span>
          </h2>
          <p className="role">{profile.title}</p>
          <p className="intro">{profile.intro}</p>
          <div className="contact-lines">
            <span>
              <Mail size={18} />
              {profile.email}
            </span>
            <span>
              <MapPin size={18} />
              {profile.location}
            </span>
          </div>
          <a className="primary-link profile-link" href="#work">
            查看项目成果
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="profile-stats-row">
          {profile.stats.slice(1).map((stat) => (
            <SpotlightCard className="stat js-stagger-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </SpotlightCard>
          ))}
        </div>
      </div>
      <div className="shell profile-detail-grid js-motion-group">
          <div className="resume-panels">
            <SpotlightCard className="mini-panel js-stagger-card">
              <h3>职业历程</h3>
              {career.map((item) => (
                <div className="resume-line" key={item.time}>
                  <span>{item.time}</span>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </SpotlightCard>
            <SpotlightCard className="mini-panel js-stagger-card">
              <h3>行业认可</h3>
              {recognitions.map((item) => (
                <div className="resume-line" key={item.title}>
                  <span>{item.year}</span>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </SpotlightCard>
          </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section work-section js-motion-section" id="work">
      <div className="shell">
        <div className="section-word js-section-word">SELECTED WORK</div>
        <div className="section-heading">
          <div className="section-kicker js-section-kicker">
            <span>02</span>
            <span>核心项目</span>
          </div>
          <h2 className="js-section-title">精选项目</h2>
          <p className="js-section-copy">
            选取 AIGC 生产管线、虚拟制片、渲染集群和自动化动态物料系统四类代表性成果，先以简略版呈现项目价值。
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StrengthSection() {
  return (
    <section className="section strength-section js-motion-section" id="strength">
      <div className="shell">
        <div className="section-word js-section-word">CORE ABILITY</div>
        <div className="section-heading compact">
          <div className="section-kicker js-section-kicker">
            <span>03</span>
            <span>核心能力</span>
          </div>
          <h2 className="js-section-title">核心能力</h2>
        </div>
        <div className="strength-grid">
          {strengths.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard as="article" className="strength-card js-stagger-card" key={item.title}>
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="contact-section js-motion-section" id="contact">
      <div className="shell contact-inner">
        <div className="section-word contact-word js-section-word">CONTACT</div>
        <div>
          <p className="eyebrow js-section-kicker">可合作方向 / AIGC 管线 / 品牌影像 / 技术落地</p>
          <h2 className="js-section-title">把创意生产变成稳定、可控、可扩展的系统。</h2>
        </div>
        <SpotlightCard className="contact-panel js-stagger-card">
          <span>
            <Mail size={20} />
            {profile.email}
          </span>
          <span>
            <WandSparkles size={20} />
            {profile.phone}
          </span>
          <a className="primary-link" href="#top">
            返回首页
            <ArrowUpRight size={18} />
          </a>
        </SpotlightCard>
      </div>
    </section>
  );
}

export default function App() {
  const appRef = useRef(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduceMotion) {
        gsap.set(
          [
            '.title-inner',
            '.js-hero-kicker',
            '.js-hero-bottom',
            '.site-header',
            '.scroll-cue',
            '.js-section-kicker',
            '.js-section-word',
            '.js-section-title',
            '.js-section-copy',
            '.js-stagger-card',
            '.profile-stage',
            '.media-reveal img',
          ],
          { clearProps: 'all', opacity: 1, y: 0, x: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' },
        );
        gsap.set('.opening-screen', { autoAlpha: 0, display: 'none' });
        return;
      }

      gsap.set('.opening-screen', { autoAlpha: 1 });
      gsap.set('.opening-mark', { yPercent: 120, rotate: 2 });
      gsap.set('.opening-line', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('.hero-video', { scale: 1.16, filter: 'blur(14px) saturate(0.6) brightness(0.42)' });
      gsap.set('.title-inner', {
        yPercent: 112,
        scaleX: 0.82,
        transformOrigin: 'left center',
        rotate: 1.5,
      });
      gsap.set(['.js-hero-kicker', '.js-hero-bottom', '.site-header', '.scroll-cue'], {
        autoAlpha: 0,
        y: 32,
      });

      const opening = gsap.timeline({ defaults: { ease: 'power4.out' } });
      opening
        .to('.opening-line', { scaleX: 1, duration: 0.9, ease: 'expo.inOut' })
        .to('.opening-mark', { yPercent: 0, rotate: 0, duration: 1.0, stagger: 0.1 }, 0.08)
        .to('.opening-screen', { yPercent: -102, duration: 1.1, ease: 'expo.inOut' }, 1.05)
        .set('.opening-screen', { autoAlpha: 0 }, 2.18)
        .to('.hero-video', { scale: 1, filter: 'blur(0px) saturate(0.9) brightness(0.68)', duration: 1.4 }, 0.92)
        .to(
          '.title-inner',
          { yPercent: 0, scaleX: 1, rotate: 0, duration: 1.25, stagger: 0.13, ease: 'expo.out' },
          1.36,
        )
        .to('.js-hero-kicker', { autoAlpha: 1, y: 0, duration: 0.82 }, 1.72)
        .to('.js-hero-bottom', { autoAlpha: 1, y: 0, duration: 0.92 }, 1.95)
        .to(['.site-header', '.scroll-cue'], { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 2.1);

      gsap.utils.toArray('.js-motion-section').forEach((section) => {
        const title = section.querySelector('.js-section-title');
        const word = section.querySelector('.js-section-word');
        const kicker = section.querySelector('.js-section-kicker');
        const copy = section.querySelector('.js-section-copy');
        const cards = section.querySelectorAll('.js-stagger-card');
        const media = section.querySelectorAll('.media-reveal img, .profile-portrait img');

        gsap.set(word, {
          autoAlpha: 0,
          xPercent: -12,
          scaleX: 0.72,
          transformOrigin: 'left center',
          filter: 'blur(14px)',
        });
        gsap.set(title, {
          autoAlpha: 0,
          yPercent: 72,
          scaleX: 0.78,
          transformOrigin: 'left center',
          clipPath: 'inset(0% 0% 100% 0%)',
        });
        gsap.set(kicker, { autoAlpha: 0, x: -72 });
        if (copy) gsap.set(copy, { autoAlpha: 0, y: 38 });
        gsap.set(cards, { autoAlpha: 0, y: 84, scale: 0.94, clipPath: 'inset(18% 0% 0% 0%)' });
        gsap.set(media, { scale: 1.18, yPercent: -4 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
          defaults: { ease: 'power4.out' },
        });

        if (word) {
          tl.to(
            word,
            { autoAlpha: 1, xPercent: 0, scaleX: 1, filter: 'blur(0px)', duration: 1.18, ease: 'expo.out' },
            0,
          );
        }
        if (kicker) tl.to(kicker, { autoAlpha: 1, x: 0, duration: 0.78 }, 0.16);
        if (title) {
          tl.to(
            title,
            { autoAlpha: 1, yPercent: 0, scaleX: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.18 },
            0.28,
          );
        }
        if (copy) tl.to(copy, { autoAlpha: 1, y: 0, duration: 0.86 }, 0.48);
        if (cards.length) {
          tl.to(
            cards,
            { autoAlpha: 1, y: 0, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 1.0, stagger: 0.11 },
            0.64,
          );
        }
        if (media.length) tl.to(media, { scale: 1, duration: 1.45, stagger: 0.08 }, 0.38);

        media.forEach((item) => {
          gsap.to(item, {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: item.closest('.project-card, .profile-stage') || section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: appRef },
  );

  return (
    <main ref={appRef}>
      <div className="opening-screen" aria-hidden="true">
        <div className="opening-copy">
          <span className="opening-mask">
            <span className="opening-mark">暗瓦</span>
          </span>
          <span className="opening-mask">
            <span className="opening-mark">AIGC PRODUCTION SYSTEM</span>
          </span>
          <i className="opening-line" />
        </div>
      </div>
      <Hero />
      <ProfileSection />
      <ProjectsSection />
      <StrengthSection />
      <ContactSection />
    </main>
  );
}
