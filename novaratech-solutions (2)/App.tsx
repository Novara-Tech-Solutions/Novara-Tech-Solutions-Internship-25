import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ArrowRight, Activity, Brain, Layers, 
  MessageSquare, ChevronRight, Zap, Globe, Shield,
  Calendar, Users, Cpu, Code, CheckCircle, Clock,
  ArrowLeft, Tag, Server, Layout, Database, Smartphone, Cloud
} from 'lucide-react';
import { HeroScene } from './components/HeroScene';
import { Page, NavItem, Project, BlogPost } from './types';
import { FEATURES, METRICS, PROJECTS, TESTIMONIALS, BLOG_POSTS } from './constants';
import { Loader } from './components/Loader';
import { BookingCalendar } from './components/BookingCalendar';
import { ServiceIcon, ServiceType } from './components/ServiceIcon';

// --- UI Components ---

const Button: React.FC<{ 
  primary?: boolean; 
  children: React.ReactNode; 
  onClick?: () => void;
  className?: string;
}> = ({ primary, children, onClick, className = '' }) => {
  const baseStyle = "px-6 py-3 rounded-lg font-display font-bold transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden group select-none";
  const primaryStyle = "bg-transparent border border-brand-cyan/30 text-white shadow-[0_0_20px_rgba(0,212,255,0.2)] hover:shadow-[0_0_40px_rgba(0,212,255,0.4)] hover:bg-brand-cyan/10 backdrop-blur-md";
  const secondaryStyle = "bg-white/5 hover:bg-white/10 text-gray-300 border border-white/5";

  return (
    <button onClick={onClick} className={`${baseStyle} ${primary ? primaryStyle : secondaryStyle} ${className}`} aria-label={typeof children === 'string' ? children : 'Button'}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {primary && (
        <div className="absolute inset-0 bg-gradient-to-r from-brand-cyan/20 to-brand-deep/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </button>
  );
};

const SectionHeading: React.FC<{ 
  title: string; 
  subtitle: string; 
  align?: 'left' | 'center' 
}> = ({ title, subtitle, align = 'center' }) => (
  <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <span className="inline-block py-1 px-3 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-bold tracking-widest uppercase mb-4">
      {subtitle}
    </span>
    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
      {title}
    </h2>
    <div className={`h-1 w-20 bg-gradient-to-r from-brand-cyan to-brand-deep rounded-full ${align === 'center' ? 'mx-auto' : 'mr-auto'}`} />
  </div>
);

const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <div onClick={onClick} className={`bg-white/5 border border-white/10 backdrop-blur-lg p-6 md:p-8 rounded-2xl hover:border-brand-cyan/50 transition-all duration-500 group relative overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${className}`}>
    <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10">{children}</div>
  </div>
);

const Badge: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
    {children}
  </span>
);

// --- Sections & Pages ---

const Navbar: React.FC<{ currentPage: Page; setPage: (p: Page) => void }> = ({ currentPage, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navItems: NavItem[] = [
    { label: 'Home', page: Page.HOME },
    { label: 'Services', page: Page.SERVICES },
    { label: 'SaaS', page: Page.SAAS_PROJECTS },
    { label: 'Automation', page: Page.AUTOMATION_PROJECTS },
    { label: 'Blog', page: Page.BLOG },
    { label: 'About', page: Page.ABOUT },
    { label: 'Contact', page: Page.CONTACT },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50">
        <div className={`absolute inset-0 transition-all duration-300 ${scrolled || isOpen ? 'bg-brand-dark/95 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'bg-transparent'}`} />

        <div className={`relative max-w-[1440px] mx-auto px-6 flex justify-between items-center transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
          <div 
            className="text-2xl font-display font-bold tracking-tighter cursor-pointer flex items-center gap-2 z-50 relative"
            onClick={() => { setPage(Page.HOME); setIsOpen(false); }}
          >
            <div className="w-8 h-8 rounded bg-gradient-to-br from-brand-cyan to-brand-deep flex items-center justify-center shadow-lg shadow-brand-cyan/20">
              <Activity className="text-white w-5 h-5" />
            </div>
            <span className="hidden sm:inline">NovaraTech<span className="text-brand-cyan">.</span></span>
          </div>

          <div className="hidden lg:flex items-center gap-6 relative z-50">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setPage(item.page)}
                className={`text-sm font-medium transition-colors hover:text-brand-cyan ${currentPage === item.page ? 'text-brand-cyan' : 'text-gray-300'}`}
              >
                {item.label}
              </button>
            ))}
            <Button primary onClick={() => setPage(Page.BOOK_CALL)} className="ml-4 py-2 px-4 text-sm">
              Book a Call
            </Button>
          </div>

          <button 
            className="lg:hidden text-white z-50 relative p-2 focus:outline-none hover:text-brand-cyan transition-colors" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div 
        className={`fixed inset-0 bg-brand-dark/98 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-8 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      >
        <div className="flex flex-col items-center gap-6 w-full px-6 text-center animate-fade-in">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => { setPage(item.page); setIsOpen(false); }}
              className={`text-3xl font-display font-bold transition-all duration-300 hover:scale-105 ${currentPage === item.page ? 'text-brand-cyan' : 'text-gray-300 hover:text-brand-cyan'}`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-8 w-full max-w-xs">
            <Button primary onClick={() => { setPage(Page.BOOK_CALL); setIsOpen(false); }} className="w-full justify-center">
              Book a Call
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

const HomePage: React.FC<{ setPage: (p: Page) => void }> = ({ setPage }) => {
  return (
    <>
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        <HeroScene />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 w-full">
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit mb-6 animate-float backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-mono text-brand-cyan">V2.0 ONLINE // SYSTEM OPTIMIZED</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 md:mb-8">
              AI Agents That Scale <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-deep">
                With Your Ambition
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 md:mb-10 max-w-2xl leading-relaxed">
              Replace manual workflows with autonomous neural networks. We engineer bespoke AI infrastructure for startups scaling from $1M to $50M ARR.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button primary onClick={() => setPage(Page.BOOK_CALL)} className="w-full sm:w-auto justify-center">
                Deploy Your Agent <ArrowRight className="w-4 h-4" />
              </Button>
              <Button onClick={() => setPage(Page.SAAS_PROJECTS)} className="w-full sm:w-auto justify-center">
                View Case Studies
              </Button>
            </div>
            
            <div className="mt-12 md:mt-16 pt-8 border-t border-white/5">
              <p className="text-xs md:text-sm text-gray-500 mb-4 tracking-widest uppercase">Trusted by Innovators At</p>
              <div className="flex flex-wrap gap-6 md:gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {['Acme Corp', 'GlobalTech', 'Nebula', 'Vertex'].map((logo) => (
                  <span key={logo} className="text-lg md:text-xl font-bold font-display">{logo}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-brand-panel/50 backdrop-blur-sm relative border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {METRICS.map((metric, i) => (
            <div key={i} className="text-center group">
              <div className="text-3xl md:text-5xl font-bold font-display text-white mb-2 group-hover:text-brand-cyan transition-colors">
                {metric.value}<span className="text-brand-blue">{metric.suffix}</span>
              </div>
              <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wider">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Engineered Intelligence" subtitle="Capabilities" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, idx) => (
              <Card key={feature.id}>
                <div className="w-12 h-12 rounded-xl bg-brand-cyan/10 flex items-center justify-center mb-6 text-brand-cyan group-hover:scale-110 transition-transform duration-300">
                  {idx === 0 ? <Zap className="w-6 h-6" /> : idx === 1 ? <Brain className="w-6 h-6" /> : <Layers className="w-6 h-6" />}
                </div>
                <h3 className="text-xl font-bold font-display mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">{feature.description}</p>
                <div className="mt-6 flex items-center text-sm text-brand-cyan font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 cursor-pointer" onClick={() => setPage(Page.SERVICES)}>
                  Explore <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-black/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading title="Founder Stories" subtitle="Results" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <Card key={t.id} className="border-brand-cyan/10">
                <div className="mb-6 text-brand-cyan">
                  <MessageSquare className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-lg md:text-2xl font-light italic text-gray-200 mb-8 leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10" />
                  <div>
                    <div className="font-bold text-white">{t.author}</div>
                    <div className="text-sm text-brand-cyan">{t.role}, {t.company}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const SaaSProjectsPage: React.FC = () => {
  const saasProjects = PROJECTS.filter(p => p.category === 'SaaS');
  
  return (
    <section className="pt-24 md:pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="SaaS Ecosystems" subtitle="Product Engineering" />
        <div className="mb-16">
          <p className="text-center text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            We build scalable, high-performance SaaS platforms using the most advanced tech stacks available in 2026. From Fintech to EdTech, our solutions are engineered for growth.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {saasProjects.map((project) => (
            <Card key={project.id} className="flex flex-col h-full p-0 overflow-hidden">
               <div className="h-48 overflow-hidden relative group">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="text-brand-cyan text-xs font-bold uppercase tracking-wider bg-black/50 backdrop-blur-md px-2 py-1 rounded border border-brand-cyan/20">
                      {project.category}
                    </span>
                    <span className="text-white font-mono text-sm bg-brand-deep/20 px-2 py-1 rounded backdrop-blur-md">{project.stats}</span>
                  </div>
               </div>
               <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold font-display mb-2 text-white">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex-grow">{project.description}</p>
                  
                  <div className="border-t border-white/5 pt-4">
                    <div className="text-xs text-gray-500 uppercase mb-2">Tech Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
               </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const AutomationProjectsPage: React.FC = () => {
  const automationProjects = PROJECTS.filter(p => p.category === 'Automation');

  return (
    <section className="pt-24 md:pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Intelligent Automation" subtitle="Operational Efficiency" />
        <div className="mb-16">
           <p className="text-center text-gray-400 max-w-2xl mx-auto text-base md:text-lg">
            Replacing manual overhead with autonomous agent swarms. We identify bottlenecks and deploy custom neural networks to solve them.
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-12 pb-20">
          {automationProjects.map((project, idx) => (
            <div key={project.id} className={`flex flex-col lg:flex-row gap-8 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2">
                 <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
                    <img src={project.image} alt={project.title} className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/80 to-transparent" />
                    <div className="absolute bottom-6 left-6">
                       <h3 className="text-3xl font-bold font-display text-white mb-2">{project.title}</h3>
                       <div className="text-brand-cyan font-mono">{project.stats}</div>
                    </div>
                 </div>
              </div>
              <div className="w-full lg:w-1/2">
                <Card className="h-full">
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-red-400 mb-2">
                      <Activity className="w-4 h-4" /> <span className="text-xs font-bold uppercase">The Problem</span>
                    </div>
                    <p className="text-gray-300 italic">"{project.problem}"</p>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex items-center gap-2 text-brand-cyan mb-2">
                      <Brain className="w-4 h-4" /> <span className="text-xs font-bold uppercase">The Agent Solution</span>
                    </div>
                    <p className="text-gray-300">{project.agent}</p>
                  </div>

                  <div className="border-t border-white/5 pt-4">
                     <div className="text-xs text-gray-500 uppercase mb-2">Agent Architecture</div>
                     <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                     </div>
                  </div>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogPage: React.FC<{ setPage: (p: Page) => void, onSelectPost: (post: BlogPost) => void }> = ({ setPage, onSelectPost }) => {
  return (
    <section className="pt-24 md:pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Insights & Intelligence" subtitle="The Blog" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {BLOG_POSTS.map((post) => (
            <Card key={post.id} onClick={() => onSelectPost(post)} className="p-0 flex flex-col h-full group hover:border-brand-cyan/50 cursor-pointer">
              <div className="h-48 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/60 backdrop-blur-md text-white text-xs px-2 py-1 rounded border border-white/10">
                    {post.tags[0]}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-col flex flex-grow">
                <div className="text-xs text-brand-cyan mb-2 flex justify-between">
                  <span>{post.date}</span>
                  <span>{post.readTime} read</span>
                </div>
                <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-brand-cyan transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/5">
                   <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-[10px] font-bold">
                      {post.author.charAt(0)}
                   </div>
                   <span className="text-xs text-gray-500">{post.author}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const BlogPostView: React.FC<{ post: BlogPost; onBack: () => void }> = ({ post, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [post]);

  return (
    <section className="pt-32 min-h-screen pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-gray-400 hover:text-brand-cyan mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Blog
        </button>
        
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map(tag => (
              <span key={tag} className="text-xs font-bold text-brand-cyan uppercase tracking-wider border border-brand-cyan/20 px-2 py-1 rounded bg-brand-cyan/5">
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center gap-6 text-gray-400 text-sm border-b border-white/10 pb-8">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" /> {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" /> {post.readTime}
            </div>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden mb-12 border border-white/10">
          <img src={post.image} alt={post.title} className="w-full h-auto max-h-[500px] object-cover" />
        </div>

        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
           <div dangerouslySetInnerHTML={{ __html: post.content }} />
           <p>
             At NovaraTech, we believe that the intersection of {post.tags[0]} and enterprise needs is where the next unicorn will be built. 
             Implementing technologies like {post.tags[1] || 'AI'} requires a fundamental shift in how we approach software architecture.
           </p>
           <p>
             The solution isn't just about adding more features; it's about removing friction.
           </p>
        </div>

        <div className="mt-20 p-8 bg-brand-cyan/5 border border-brand-cyan/20 rounded-2xl text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to build the future?</h3>
          <p className="text-gray-400 mb-6">Let's discuss how {post.tags[0]} can transform your business logic.</p>
          <Button primary className="mx-auto" onClick={() => window.location.href = '#'}>Book a Consultation</Button>
        </div>
      </div>
    </section>
  );
};

const AboutPage: React.FC = () => (
  <section className="pt-24 md:pt-32 min-h-screen">
    <div className="max-w-7xl mx-auto px-6">
      <SectionHeading title="Forging the Future" subtitle="About Us" />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
        <div className="prose prose-invert max-w-none">
          <p className="text-xl md:text-2xl text-white font-light leading-relaxed mb-6">
            NovaraTech Solutions provides premier <span className="text-brand-cyan">SaaS-based services</span> and intelligent automation for forward-thinking enterprises.
          </p>
          <p className="text-gray-400 mb-6 text-base md:text-lg">
            We are a collective of ex-Google engineers, computational designers, and product strategists obsessed with efficiency. We don't just wrap GPT-4 in a shiny UI; we architect proprietary agent swarms that live within your business logic.
          </p>
          <p className="text-gray-400 text-base md:text-lg">
            Our mission is to help 1,000 startups reach $50M ARR with teams half the size of their competitors by leveraging two core pillars: <strong className="text-white">AI Automation</strong> and <strong className="text-white">High-Performance Web Development</strong>.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center py-6 md:py-8">
            <Users className="w-8 h-8 text-brand-cyan mx-auto mb-2" />
            <div className="text-2xl md:text-3xl font-bold text-white">15+</div>
            <div className="text-[10px] md:text-xs text-gray-500 uppercase">Engineers</div>
          </Card>
          <Card className="text-center py-6 md:py-8">
            <Code className="w-8 h-8 text-brand-blue mx-auto mb-2" />
            <div className="text-2xl md:text-3xl font-bold text-white">500+</div>
            <div className="text-[10px] md:text-xs text-gray-500 uppercase">Repos</div>
          </Card>
          <Card className="text-center py-6 md:py-8 col-span-2 bg-gradient-to-r from-brand-cyan/10 to-transparent">
            <Cpu className="w-8 h-8 text-white mx-auto mb-2" />
            <div className="text-3xl md:text-4xl font-bold text-white">1B+</div>
            <div className="text-[10px] md:text-xs text-gray-500 uppercase">Tokens Processed</div>
          </Card>
        </div>
      </div>

      <div className="mb-20">
        <h3 className="text-2xl font-display font-bold mb-8 text-center text-white">Our Tech Ecosystem</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded bg-brand-cyan/20 flex items-center justify-center text-brand-cyan">
                <Layout className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-bold text-white">Modern Web Development</h4>
            </div>
            <p className="text-gray-400 mb-6 text-sm">
              We build lighting-fast, SEO-optimized SaaS platforms using bleeding-edge frameworks.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Next.js 15', 'React Server Components', 'TypeScript 5', 'Tailwind v4', 'Rust (Wasm)', 'PostgreSQL', 'Redis', 'GraphQL'].map(tech => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded bg-brand-deep/20 flex items-center justify-center text-brand-deep">
                <Brain className="w-5 h-5" />
              </div>
              <h4 className="text-xl font-bold text-white">AI & Automation</h4>
            </div>
            <p className="text-gray-400 mb-6 text-sm">
              Autonomous agents and vector search systems designed for enterprise scale.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Python 3.12', 'PyTorch', 'LangChain', 'LlamaIndex', 'Pinecone', 'OpenAI GPT-4o', 'Celery', 'Docker'].map(tech => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="border-t border-white/5 pt-12 pb-20">
        <h3 className="text-2xl font-display font-bold mb-8 text-center">Leadership</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
           {['Rameez Aziz', 'Rana Muhammad Awais'].map(leader => (
             <div key={leader} className="group text-center">
               <div className="w-24 h-24 md:w-32 md:h-32 mx-auto rounded-full bg-white/5 mb-4 overflow-hidden border border-white/10 group-hover:border-brand-cyan/50 transition-colors relative">
                  <div className="w-full h-full bg-gradient-to-tr from-brand-dark to-brand-panel opacity-80" />
                  <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white/20">
                    {leader.split(' ').map(n => n[0]).join('')}
                  </div>
               </div>
               <div className="font-bold text-white text-lg">{leader}</div>
             </div>
           ))}
        </div>
      </div>
    </div>
  </section>
);

const ServicesPage: React.FC = () => {
  const services: { id: string; type: ServiceType; title: string; description: string; features: string[] }[] = [
    {
      id: 'app',
      type: 'app',
      title: 'App Development',
      description: 'Native & Cross-Platform Engineering. We build high-performance mobile applications using React Native and Swift, ensuring 60fps interaction and seamless offline capabilities.',
      features: ['iOS & Android', 'React Native / Expo', 'Offline-First', 'Biometric Security']
    },
    {
      id: 'web',
      type: 'web',
      title: 'Web Development',
      description: 'Next-Gen Web Architectures. From immersive 3D landing pages to complex enterprise dashboards, we leverage Next.js 14 and WebGL for blazing-fast experiences.',
      features: ['Next.js 14 (RSC)', 'WebGL / Three.js', 'SEO Optimization', 'PWA Support']
    },
    {
      id: 'database',
      type: 'database',
      title: 'Database Solutions',
      description: 'High-Scale Data Infrastructure. Optimized SQL/NoSQL structures, vector databases for AI RAG pipelines, and real-time synchronization architectures.',
      features: ['PostgreSQL', 'Vector Search', 'Redis Caching', 'Real-time Sync']
    },
    {
      id: 'saas',
      type: 'saas',
      title: 'SaaS Based Solutions',
      description: 'End-to-End Product Engineering. Complete SaaS lifecycle handling including subscription management, multi-tenancy, RBAC, and secure authentication flows.',
      features: ['Multi-tenancy', 'Stripe Integration', 'Auth0 / Clerk', 'Scalable Microservices']
    },
    {
      id: 'ai',
      type: 'ai',
      title: 'AI Automation',
      description: 'Autonomous Neural Agents. Deploy custom LLM agents that integrate deep within your business logic to automate support, sales, and complex operational workflows.',
      features: ['Custom LLMs', 'Agent Swarms', 'Process Automation', 'Predictive Analytics']
    }
  ];

  return (
    <section className="pt-24 md:pt-32 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Core Competencies" subtitle="Services" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
          {services.map((service) => (
            <Card key={service.id} className="h-full flex flex-col">
              <ServiceIcon type={service.type} />
              
              <h3 className="text-2xl font-bold font-display text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
              
              <div className="border-t border-white/5 pt-4 mt-auto">
                 <div className="flex flex-wrap gap-2">
                    {service.features.map(f => (
                      <Badge key={f}>{f}</Badge>
                    ))}
                 </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookCallPage: React.FC = () => (
  <section className="pt-24 md:pt-32 min-h-screen pb-20">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <SectionHeading title="Schedule a Consultation" subtitle="Let's Talk" />
      <p className="text-gray-400 mb-12 text-lg max-w-2xl mx-auto">
        Ready to scale your operations? Select a time below to speak directly with our engineering team. No salespeople, just architects.
      </p>
      <div className="text-left">
        <BookingCalendar />
      </div>
    </div>
  </section>
);

const ContactPage: React.FC = () => (
  <section className="pt-24 md:pt-32 min-h-screen">
    <div className="max-w-4xl mx-auto px-6">
      <SectionHeading title="Get in Touch" subtitle="Contact" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
          <p className="text-gray-400 mb-8">
            Have a question or want to discuss a potential partnership? Reach out to us directly.
          </p>
          <div className="space-y-6 text-gray-400">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-cyan/10 rounded flex items-center justify-center text-brand-cyan">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white font-bold">HQ</div>
                <div>San Francisco, CA</div>
              </div>
            </div>
             <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-cyan/10 rounded flex items-center justify-center text-brand-cyan">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="text-white font-bold">Email</div>
                <div>hello@novaratech.com</div>
              </div>
            </div>
          </div>
        </div>
        <Card>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-1">Name</label>
              <input type="text" className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-brand-cyan outline-none transition-colors" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-1">Email</label>
              <input type="email" className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-brand-cyan outline-none transition-colors" placeholder="john@company.com" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-400 mb-1">Message</label>
              <textarea className="w-full bg-black/30 border border-white/10 rounded p-3 text-white focus:border-brand-cyan outline-none h-32 transition-colors" placeholder="Tell us about your project..."></textarea>
            </div>
            <Button primary className="w-full justify-center">Send Message</Button>
          </form>
        </Card>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="py-12 border-t border-white/10 bg-black/20 mt-auto">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-2">
        <Activity className="text-brand-cyan w-5 h-5" />
        <span className="font-display font-bold text-white">NovaraTech.</span>
      </div>
      <div className="text-gray-500 text-sm">
        © {new Date().getFullYear()} NovaraTech Solutions. All rights reserved.
      </div>
      <div className="flex gap-6 text-gray-400">
        <a href="#" className="hover:text-brand-cyan transition-colors">Twitter</a>
        <a href="#" className="hover:text-brand-cyan transition-colors">LinkedIn</a>
        <a href="#" className="hover:text-brand-cyan transition-colors">GitHub</a>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [page, setCurrentPage] = useState<Page>(Page.HOME);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Wrapper for page navigation that triggers loader
  const setPage = (newPage: Page) => {
    if (newPage === page) return;
    setIsLoading(true);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentPage(newPage);
  };

  const handleSelectPost = (post: BlogPost) => {
    setIsLoading(true);
    setSelectedBlog(post);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentPage(Page.BLOG_POST);
  };

  const handleBackToBlog = () => {
    setIsLoading(true);
    setSelectedBlog(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCurrentPage(Page.BLOG);
  };
  
  const renderPage = () => {
    switch(page) {
      case Page.HOME: return <HomePage setPage={setPage} />;
      case Page.SERVICES: return <ServicesPage />;
      case Page.SAAS_PROJECTS: return <SaaSProjectsPage />;
      case Page.AUTOMATION_PROJECTS: return <AutomationProjectsPage />;
      case Page.BLOG: return <BlogPage setPage={setPage} onSelectPost={handleSelectPost} />;
      case Page.BLOG_POST: return selectedBlog ? <BlogPostView post={selectedBlog} onBack={handleBackToBlog} /> : <BlogPage setPage={setPage} onSelectPost={handleSelectPost} />;
      case Page.ABOUT: return <AboutPage />;
      case Page.BOOK_CALL: return <BookCallPage />;
      case Page.CONTACT: return <ContactPage />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-cyan selection:text-black flex flex-col">
      {isLoading && <Loader onFinish={() => setIsLoading(false)} />}
      
      <Navbar currentPage={page} setPage={setPage} />
      <main className="flex-grow animate-fade-in">
        {renderPage()}
      </main>
      <Footer />
      
      {page !== Page.BOOK_CALL && (
        <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
          <Button primary className="w-full justify-center shadow-2xl shadow-brand-cyan/20 backdrop-blur-xl bg-brand-dark/80" onClick={() => setPage(Page.BOOK_CALL)}>
            Book Free Audit
          </Button>
        </div>
      )}
    </div>
  );
};

export default App;