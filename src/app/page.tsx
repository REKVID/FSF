"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Wind, 
  Moon, 
  Sun, 
  Battery, 
  Brain, 
  Sprout, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Plus, 
  Minus,
  MessageSquare,
  Sparkles,
  Smartphone,
  Check,
  Menu,
  X,
  Target,
  Zap,
  Layout,
  Instagram,
  Twitter,
  Facebook,
  Activity,
  Leaf,
  Globe,
  Play,
  User,
  Flame,
  Lock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getSiteData } from './actions';

// --- Animations ---

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn("fixed top-0 w-full z-[100] px-6 py-6 transition-all duration-500", scrolled ? "py-3" : "py-6")}>
      <div
        className={cn(
          "max-w-7xl mx-auto flex items-center justify-between rounded-[2rem] px-8 py-3 transition-all duration-500",
          scrolled ? "glass shadow-2xl bg-white/60" : "bg-transparent border border-transparent"
        )}
      >
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg group-hover:rotate-[360deg] transition-transform duration-700">
            <Compass className="text-white w-6 h-6" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-black tracking-tighter text-slate-900">Забота фитнес AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {['Возможности', 'Цены'].map((item) => (
            <a key={item} href={`#${item}`} className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-slate-900 transition-all group-hover:w-full" />
            </a>
          ))}
          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-2xl font-black text-sm transition-all shadow-xl hover:shadow-indigo-300/40 active:scale-95">
            Начать
          </button>
        </div>

        <button className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-slate-100" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="text-slate-900 w-5 h-5" /> : <Menu className="text-slate-900 w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-24 left-6 right-6 glass p-8 rounded-[2.5rem] md:hidden flex flex-col gap-6 shadow-2xl border border-white/40"
          >
            {['Возможности', 'Цены'].map((item) => (
              <a key={item} href="#" className="text-2xl font-black text-slate-900" onClick={() => setIsOpen(false)}>{item}</a>
            ))}
            <button className="bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl outline-none flex items-center gap-3 justify-center">
              <MessageSquare className="w-5 h-5" />
              Открыть Telegram
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const AppPreview = () => {
  // Имитация экрана «Сводка» из основного приложения
  return (
    <div className="p-5 pt-6 flex flex-col h-full bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
      {/* Статус-бар */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-[10px] font-black text-slate-400">10:45</span>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-slate-300" />
          <div className="w-3 h-3 rounded-full bg-slate-300" />
          <Battery className="w-4 h-4 text-slate-300" />
        </div>
      </div>

      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-[11px] text-slate-400 font-medium">Добро пожаловать,</p>
          <p className="text-lg font-bold text-slate-900">Гость</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
          <User className="w-4 h-4 text-indigo-500" />
        </div>
      </div>

      {/* Практика дня */}
      <div className="mb-4">
        <p className="text-[12px] font-semibold text-slate-500 mb-2">Практика дня</p>
        <div className="glass-panel rounded-3xl p-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-200/40 rounded-full blur-2xl translate-x-6 -translate-y-6" />
          <div className="relative z-10 flex flex-col gap-2">
            <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[9px] font-semibold uppercase tracking-wider w-fit">
              Баланс
            </span>
            <p className="text-[15px] font-semibold text-slate-900 leading-snug">
              Утренняя практика<br />для спины
            </p>
            <p className="text-[11px] text-slate-500 flex items-center gap-2">
              <Leaf className="w-3 h-3" /> 25 мин • Средняя нагрузка
            </p>
            <button className="mt-1 w-full py-2.5 bg-slate-900 text-white rounded-2xl text-[11px] font-semibold flex items-center justify-center gap-1 active:scale-95 transition-all">
              <Play className="w-3 h-3 fill-white" />
              Начать сессию
            </button>
          </div>
        </div>
      </div>

      {/* Статистика */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="glass-panel rounded-2xl p-3 flex flex-col gap-1">
          <Flame className="w-4 h-4 text-orange-400 mb-1" />
          <span className="text-lg font-bold text-slate-900">3 дня</span>
          <span className="text-[9px] text-slate-500 uppercase tracking-widest">Серия</span>
        </div>
        <div className="glass-panel rounded-2xl p-3 flex flex-col gap-1">
          <Activity className="w-4 h-4 text-emerald-500 mb-1" />
          <span className="text-lg font-bold text-slate-900">12</span>
          <span className="text-[9px] text-slate-500 uppercase tracking-widest">Практик</span>
        </div>
      </div>

      {/* Рекомендации AI */}
      <div className="flex-1 flex flex-col gap-2 overflow-hidden">
        <p className="text-[12px] font-semibold text-slate-500 mb-1 flex items-center gap-1">
          <Brain className="w-4 h-4 text-indigo-500" />
          Забота AI рекомендует
        </p>
        <div className="flex-1 flex flex-col gap-2 overflow-y-auto pb-2">
          {[
            'Мобилизация шеи и плеч',
            'Дыхание перед сном',
            'Растяжка после офиса',
          ].map((title, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-3 flex items-center justify-between active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div>
                <p className="text-[13px] font-semibold text-slate-900">{title}</p>
                <p className="text-[10px] text-slate-500">10–15 мин • Мягкая нагрузка</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Нижняя кнопка */}
      <div className="mt-3 pt-2">
      </div>
    </div>
  );
};

const IPhoneFrame = ({ children }: { children: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="relative mx-auto w-full max-w-[340px] aspect-[9/18.5] bg-slate-900 rounded-[4rem] p-3.5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)] ring-1 ring-white/20 select-none"
  >
    {/* Dynamic Island */}
    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-28 h-7 bg-slate-950 rounded-full z-[101] flex items-center justify-center flex-col shadow-inner">
       <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full absolute right-6 blur-[1px] animate-pulse" />
    </div>
    

    {/* Content */}
    <div className="w-full h-full bg-slate-100 rounded-[3.2rem] overflow-hidden relative shadow-inner">
      <div className="absolute inset-0 bg-white/40 z-0" />
      <div className="relative z-10 h-full overflow-hidden">
        {children}
      </div>
    </div>
  </motion.div>
);

const Hero = ({ stats }: { stats: any[] }) => {
  const userStat = stats.find(s => s.label === 'Пользователей')?.value || '100+';

  return (
    <section className="relative pt-44 pb-32 px-6 yoga-gradient min-h-screen flex items-center overflow-visible">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-10"
        >
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-3 px-6 py-2.5 glass rounded-full text-slate-800 font-black border border-white/60 shadow-md backdrop-blur-3xl hover:shadow-xl transition-all"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-indigo-600" />
            </motion.div>
            <span className="text-sm tracking-wide">AI-ИНСТРУКТОР НОВОГО ПОКОЛЕНИЯ</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter text-slate-900"
          >
            Забота <br />
            <motion.span 
              className="gradient-text"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
              фитнес AI
            </motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-slate-500 max-w-lg leading-relaxed font-bold italic opacity-80"
          >
            Персональные тренировки, которые чувствуют ваше тело. Без инструкторов, без очередей, только вы и идеальный ритм.
          </motion.p>
          
          <div className="flex flex-wrap gap-5 pt-4">
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-slate-300 transition-all flex items-center gap-4 group glass-dark backdrop-blur-xl"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MessageSquare className="w-7 h-7" />
              </motion.div>
              Открыть Telegram
            </motion.button>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex items-center gap-8 pt-8 border-t border-slate-200 glass rounded-3xl p-6 backdrop-blur-xl border-white/40"
          >
            <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.1 + 1.1, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  className={`w-14 h-14 rounded-full border-4 border-white flex items-center justify-center font-black text-white shadow-xl bg-gradient-to-tr ${i % 2 === 0 ? 'from-indigo-600 to-blue-500' : 'from-accent to-purple-400'} cursor-pointer`}
                >
                   {['A', 'K', 'M', 'P'][i-1]}
                </motion.div>
              ))}
            </div>
            <motion.div 
              className="space-y-1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 }}
            >
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest leading-none">Присоединились</p>
              <p className="text-2xl font-black text-slate-900 tracking-tighter leading-none">
                <motion.span 
                  className="text-indigo-600"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {userStat}
                </motion.span> атлетов
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative perspective-1000"
        >
          <IPhoneFrame>
            <AppPreview />
          </IPhoneFrame>
          
          {/* Decorative Floating Elements - Smoother Animations */}
          <motion.div 
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 1.5, 0],
              scale: [1, 1.02, 1]
            }} 
            transition={{ duration: 8, repeat: Infinity, ease: [0.4, 0, 0.6, 1] }}
            className="absolute -top-10 -right-8 glass p-6 rounded-[2rem] shadow-2xl z-20 hidden md:block border-2 border-white/80 backdrop-blur-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
                <Sprout className="text-green-500 w-7 h-7" />
              </div>
              <div>
                <p className="text-lg font-black text-slate-900 leading-none">+15%</p>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Твое тело</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ 
              y: [0, 15, 0],
              rotate: [0, -1.5, 0],
              scale: [1, 1.02, 1]
            }} 
            transition={{ duration: 9, repeat: Infinity, ease: [0.4, 0, 0.6, 1] }}
            className="absolute bottom-16 -left-16 glass p-6 rounded-[2.5rem] shadow-2xl z-20 hidden md:block border-2 border-white/80 backdrop-blur-2xl"
          >
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center ring-8 ring-indigo-50/50">
                <Activity className="text-indigo-600 w-7 h-7" />
              </div>
              <div>
                <p className="text-xl font-black text-slate-900 tracking-tighter">46 ms HRV</p>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Анализ стресса</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="text-center mb-24 space-y-4"
  >
    <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-none tracking-tighter">{children}</h2>
    {subtitle && <p className="text-xl text-slate-500 font-bold italic">{subtitle}</p>}
  </motion.div>
);

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, type: "spring", stiffness: 100 }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="p-10 glass rounded-[3rem] border border-white/40 shadow-xl hover:shadow-2xl transition-all group backdrop-blur-2xl relative overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <motion.div 
      className="w-16 h-16 bg-slate-50 rounded-3xl mb-8 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500 relative z-10"
      whileHover={{ rotate: [0, -10, 10, 0] }}
      transition={{ duration: 0.5 }}
    >
      <Icon className="w-8 h-8" />
    </motion.div>
    <h3 className="text-2xl font-black text-slate-900 mb-4 relative z-10">{title}</h3>
    <p className="text-slate-500 font-medium leading-relaxed relative z-10">{desc}</p>
  </motion.div>
);

const Features = () => (
  <motion.section 
    id="Возможности" 
    className="py-44 px-6 bg-slate-50/50 border-y border-slate-100 rounded-[5rem] -mt-10 mb-10 relative z-10 overflow-hidden"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
  >
    <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/30 via-transparent to-accent/20 blur-3xl" />
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeading subtitle="Опережая время и фитнес-клубы">Инновации Заботы AI</SectionHeading>
      
      <motion.div 
        className="grid md:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2, delayChildren: 0.3 }}
      >
        {[
          { icon: Brain, title: 'Нейро-адаптация', desc: 'Программа подстраивается под уровень дофамина и степень усталости на основе вашей активности.' },
          { icon: Target, title: 'Тотальный фокус', desc: 'AI анализирует биометрию в реальном времени, корректируя темп тренировки для входа в состояние потока.' },
          { icon: Globe, title: 'Экосистема', desc: 'Всё, что вам нужно — это смартфон и коврик. Ваш зал теперь находится там, где вы.' }
        ].map((f, i) => <FeatureCard key={i} {...f} delay={i * 0.15} />)}
      </motion.div>
    </div>
  </motion.section>
);

const Testimonials = ({ items }: { items: any[] }) => (
  <motion.section 
    className="py-44 px-6 bg-slate-900 text-white rounded-[6rem] mx-6 my-20 relative overflow-hidden shadow-[0_100px_150px_-50px_rgba(0,0,0,0.5)]"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
  >
    <motion.div 
      className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/20 blur-[200px] rounded-full"
      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
    <motion.div 
      className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/20 blur-[200px] rounded-full"
      animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
      transition={{ duration: 10, repeat: Infinity }}
    />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <SectionHeading subtitle="Честные истории наших атлетов">
        <span className="text-white italic">Мнение сообщества</span>
      </SectionHeading>

      <motion.div 
        className="grid md:grid-cols-3 gap-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        {items.map((rev, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="p-12 glass rounded-[4rem] border border-white/20 flex flex-col gap-10 hover:bg-white/10 transition-all backdrop-blur-2xl shadow-2xl"
          >
            <div className="flex gap-1.5 text-indigo-400">
              {[...Array(rev.rating)].map((_, j) => (
                <Star key={j} className="w-5 h-5 fill-current" />
              ))}
            </div>
            <p className="text-2xl font-black italic font-serif leading-tight">
              {rev.text}
            </p>
            <div className="flex items-center gap-5 mt-auto">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center font-black text-2xl shadow-2xl ring-4 ring-white/5">
                 {rev.avatar}
              </div>
              <div className="space-y-1">
                 <p className="font-black text-xl leading-none">{rev.name}</p>
                 <p className="text-[10px] text-white/30 tracking-[0.3em] font-black uppercase">GOLD ACCESS</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </motion.section>
);

const Pricing = () => (
  <motion.section 
    id="Цены" 
    className="py-44 px-6 relative overflow-hidden"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/20 via-transparent to-accent/10 blur-3xl" />
    <div className="max-w-6xl mx-auto relative z-10">
      <SectionHeading subtitle="Инвестиция, которая окупается здоровьем">Тарифные планы</SectionHeading>

      <motion.div 
        className="grid md:grid-cols-2 gap-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        <motion.div 
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, type: "spring" }}
           whileHover={{ scale: 1.02, y: -5 }}
           className="p-14 glass rounded-[4rem] border border-white/40 flex flex-col gap-12 hover:shadow-xl transition-all backdrop-blur-2xl"
        >
           <div className="space-y-6">
              <span className="px-5 py-2 bg-slate-100 rounded-full text-xs font-black uppercase tracking-widest text-slate-400">Basic Access</span>
              <div className="flex items-baseline gap-2">
                 <span className="text-7xl font-black text-slate-900 leading-none">$0</span>
                 <span className="text-slate-400 font-bold uppercase text-xs tracking-widest italic">Lifetime</span>
              </div>
           </div>
           
           <div className="space-y-6">
              {['Доступ к базовым практикам', 'Личный кабинет', 'AI-анализ (ограничено)'].map(f => (
                <div key={f} className="flex items-center gap-4 text-slate-600 font-bold">
                   <div className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center text-slate-300">
                      <Check className="w-4 h-4" />
                   </div>
                   {f}
                </div>
              ))}
           </div>
           
           <button className="w-full py-6 border-4 border-slate-900 text-slate-900 rounded-[2.5rem] font-black text-xl hover:bg-slate-900 hover:text-white transition-all mt-auto active:scale-95">
              Попробовать
           </button>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, y: 30, scale: 0.95 }}
           whileInView={{ opacity: 1, y: 0, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, type: "spring" }}
           whileHover={{ scale: 1.05, y: -10 }}
           className="p-14 bg-slate-900 text-white rounded-[4rem] flex flex-col gap-12 shadow-[0_50px_100px_rgba(0,0,0,0.3)] relative overflow-hidden z-20"
        >
           <div className="absolute top-0 right-0 px-8 py-3 bg-indigo-600 text-white font-black text-xs rounded-bl-3xl uppercase tracking-widest shadow-2xl">RECOMMANDED</div>
           
           <div className="space-y-6 relative z-10">
              <span className="px-5 py-2 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-indigo-400 border border-white/5">FULL POTENTIAL</span>
              <div className="flex items-baseline gap-2">
                 <span className="text-7xl font-black text-white leading-none">$19</span>
                 <span className="text-white/30 font-bold uppercase text-xs tracking-widest italic italic">/Month</span>
              </div>
           </div>

           <div className="space-y-6 relative z-10">
              {['Безлимитные AI-тренировки', '24/7 Поддержка наставника', 'Глубокая биометрия HRV', 'Синхронизация с Apple Health'].map(f => (
                <div key={f} className="flex items-center gap-4 text-white font-bold opacity-80">
                   <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/20">
                      <Check className="w-4 h-4" />
                   </div>
                   {f}
                </div>
              ))}
           </div>
           
           <button className="w-full py-6 bg-white text-slate-900 rounded-[2.5rem] font-black text-xl hover:scale-105 transition-all mt-auto shadow-2xl active:scale-95">
              Стать Premium
           </button>
        </motion.div>
      </motion.div>
    </div>
  </motion.section>
);

const Footer = () => (
  <motion.footer 
    className="pt-44 pb-16 px-6 bg-white border-t border-slate-100 relative overflow-hidden"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
  >
    <div className="absolute inset-0 bg-gradient-to-t from-slate-50/50 to-transparent" />
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-32 px-4 relative z-10">
      <motion.div 
        className="space-y-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center gap-3">
          <motion.div 
            className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.6 }}
          >
            <Compass className="w-7 h-7" />
          </motion.div>
          <span className="text-3xl font-black text-slate-900 tracking-tighter">Забота фитнес AI</span>
        </div>
        <p className="text-slate-400 font-bold leading-relaxed max-w-[240px]">
          Новая эра личного благополучия через искусственный интеллект.
        </p>
        <div className="flex gap-8">
          <motion.div whileHover={{ scale: 1.3, rotate: 5 }} whileTap={{ scale: 0.9 }}>
            <Instagram className="w-7 h-7 text-slate-200 hover:text-slate-900 cursor-pointer transition-colors" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.3, rotate: -5 }} whileTap={{ scale: 0.9 }}>
            <Twitter className="w-7 h-7 text-slate-200 hover:text-slate-900 cursor-pointer transition-colors" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.3, rotate: 5 }} whileTap={{ scale: 0.9 }}>
            <Facebook className="w-7 h-7 text-slate-200 hover:text-slate-900 cursor-pointer transition-colors" />
          </motion.div>
        </div>
      </motion.div>
      
      {['Сервис', 'О нас', 'Помощь'].map((cat, i) => (
        <motion.div 
          key={cat} 
          className="space-y-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.1 }}
        >
           <h4 className="font-black text-slate-500 mb-8 uppercase tracking-[0.3em] text-[10px]">{cat}</h4>
           <ul className="space-y-6 text-base text-slate-500 font-bold">
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Программы AI</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Команда</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">Privacy Policy</li>
              <li className="hover:text-slate-900 transition-colors cursor-pointer">База знаний</li>
           </ul>
        </motion.div>
      ))}
    </div>
    
    <div className="max-w-7xl mx-auto py-12 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-10">
       <div className="text-slate-300 text-xs font-black uppercase tracking-widest">© 2026 Забота фитнес AI — ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ НА СЛУЖБЕ ЗДОРОВЬЯ</div>
       <div className="flex items-center gap-1.5 font-black text-slate-900 tracking-[0.4em] text-[10px] bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
          NEXT-GEN <span className="text-indigo-600">FITNESS</span>
       </div>
    </div>
  </motion.footer>
);

export default function LandingPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    getSiteData().then(setData);
  }, []);

  if (!data) return (
    <div className="h-screen w-full bg-slate-50 flex flex-col items-center justify-center gap-6">
      <Compass className="w-12 h-12 text-slate-900 animate-spin" strokeWidth={3} />
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Загрузка AI Сознания</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-white selection:bg-slate-900 selection:text-white relative overflow-hidden">
      {/* Dynamic Ambient Background Elements */}
      <div className="fixed top-0 right-0 w-[50vh] h-[50vh] bg-indigo-50/30 rounded-full blur-[100px] -z-1" />
      <div className="fixed bottom-0 left-0 w-[40vh] h-[40vh] bg-accent/20 rounded-full blur-[100px] -z-1" />

      <Navbar />
      <Hero stats={data.stats} />
      
      <section className="py-24 relative overflow-hidden">
         <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-16 px-10 relative z-10">
            {data.stats.map((s: any, i: number) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col gap-2 min-w-[120px]"
              >
                 <span className="text-6xl font-black text-slate-900 leading-none tracking-tighter">{s.value}</span>
                 <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] pl-1">{s.label}</span>
              </motion.div>
            ))}
         </div>
      </section>

      <Features />
      
      <section className="py-32 px-6 overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
               <motion.div {...fadeInUp} className="space-y-10">
                  <h2 className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.9] tracking-tighter">
                     Гаджеты больше <br /> не нужны.
                  </h2>
                  <p className="text-xl text-slate-500 font-bold italic leading-relaxed">
                     Забота фитнес AI использует камеру смартфона и передовую компьютерную систему зрения для анализа вашей формы и углов движения.
                  </p>
                  <div className="space-y-6">
                     {['Бесплатный вход', 'Мгновенная калибровка', 'Анализ осанки'].map(item => (
                        <div key={item} className="flex items-center gap-4">
                           <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                           <span className="text-sm font-black text-slate-900 uppercase tracking-widest">{item}</span>
                        </div>
                     ))}
                  </div>
               </motion.div>
               
               <motion.div 
                 initial={{ opacity: 0, x: 50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative h-[400px] bg-slate-900 rounded-[4rem] group overflow-hidden"
               >
                  <div className="absolute inset-0 bg-transparent flex items-center justify-center">
                     <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                        <Play className="w-8 h-8 text-white fill-current" />
                     </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-transparent" />
                  <div className="absolute bottom-10 left-10 text-white space-y-2">
                     <p className="text-xs font-black uppercase tracking-widest opacity-60 italic">Demo Reel 2026</p>
                     <p className="text-2xl font-black">Смотреть как это работает</p>
                  </div>
               </motion.div>
            </div>
         </div>
      </section>

      <Testimonials items={data.testimonials} />
      <Pricing />
      
      <motion.section 
        className="px-6 pb-44 relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.div 
           initial={{ opacity: 0, scale: 0.95, y: 30 }}
           whileInView={{ opacity: 1, scale: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, type: "spring" }}
           className="max-w-7xl mx-auto bg-slate-900 p-20 md:p-32 rounded-[6rem] text-center space-y-16 relative overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.4)] glass-dark backdrop-blur-2xl"
        >
          <motion.div 
            className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-accent/20 blur-[120px] opacity-50"
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
              opacity: [0.5, 0.7, 0.5]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <div className="relative z-10 flex flex-col items-center gap-12">
            <motion.h2 
              className="text-5xl md:text-9xl font-black text-white italic leading-[0.8] tracking-tighter"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Начни <br />Свой путь.
            </motion.h2>
            <motion.p 
              className="text-white/40 text-2xl font-bold max-w-xl italic"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Твое тело скажет тебе «спасибо» через 24 часа после первой AI-практики.
            </motion.p>
            <motion.button 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.6 }}
               whileHover={{ scale: 1.1, y: -5 }}
               whileTap={{ scale: 0.95 }}
               className="bg-white text-slate-900 px-20 py-8 rounded-[3rem] text-3xl font-black shadow-2xl transition-all flex items-center gap-6 hover:shadow-white/20 glass"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MessageSquare className="w-10 h-10" />
              </motion.div>
              Открыть Telegram
            </motion.button>
          </div>
        </motion.div>
      </motion.section>
      
      <Footer />
    </div>
  );
}
