import React from 'react'
import { skills } from '../../data/skills'
import * as Icons from 'lucide-react'
import FadeIn from '../animations/Fadein'

function Skills() {
    // 1. تصنيف المهارات (تأكد من مطابقة الأسماء لملف الـ data)
    const skillCategories = {
        'Frontend Development': [
            skills.find(s => s.name === 'React.js'),
            skills.find(s => s.name === 'JavaScript'),
            skills.find(s => s.name === 'TypeScript'),
            skills.find(s => s.name === 'Next.js'),
            skills.find(s => s.name === 'Tailwind CSS'),
            skills.find(s => s.name === 'Redux'),
        ].filter(Boolean),
        'Backend & APIs': [
            skills.find(s => s.name === 'Node.js'),
            skills.find(s => s.name === 'REST APIs'),
        ].filter(Boolean),
        'Tools & Others': [
            skills.find(s => s.name === 'Git & Github'),
            skills.find(s => s.name === 'Responsive'),
            skills.find(s => s.name === 'Figma'),
            skills.find(s => s.name === 'Vite'),
        ].filter(Boolean),
    };

    // 2. حساب نسبة التمكن
    const getProficiencyLevel = (level) => {
        const levels = {
            'Expert': 95,
            'Advanced': 80,
            'Intermediate': 65,
        };
        return levels[level] || 50;
    }

    // 3. تحديد ألوان المستوى
    const getLevelColor = (level) => {
        const colors = {
            'Expert': 'text-[#8DFF69] bg-[#8DFF69]/10 border-[#8DFF69]/20',
            'Advanced': 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
            'Intermediate': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
        };
        return colors[level] || 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }

    return (
        <section id='skills' className='relative py-24 bg-black overflow-hidden'>
            {/* الخلفية المضيئة */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-20 w-125 h-125 bg-primary/10 rounded-full blur-[120px] opacity-30"></div>
                <div className="absolute bottom-1/4 -right-20 w-125 h-125 bg-primary/10 rounded-full blur-[120px] opacity-30"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn delay={100}>
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-6">
                            <Icons.Sparkles className='w-4 h-4 text-primary' />
                            <span className='text-xs md:text-sm text-primary font-semibold uppercase tracking-wider'>My Expertise</span>
                        </div>
                        <h2 className='text-4xl md:text-5xl font-bold text-white mb-6 italic tracking-tight'>
                            Skills & <span className="text-primary">Technologies</span>
                        </h2>
                        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            I specialize in building modern, high-performance web applications using the latest industry standards.
                        </p>
                    </div>
                </FadeIn>

                {/* شبكة التصنيفات */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {Object.entries(skillCategories).map(([category, categorySkills], categoryIndex) => (
                        <FadeIn key={category} delay={categoryIndex * 150}>
                            <div className="relative bg-[#0A0A0A] border border-white/5 rounded-3xl p-8 hover:border-primary/20 transition-all duration-500 group h-full">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-1.5 h-10 bg-linear-to-b from-primary to-primary/20 rounded-full"></div>
                                    <h3 className='text-xl font-bold text-white tracking-wide'>{category}</h3>
                                </div>

                                <div className="space-y-7">
                                    {categorySkills.map((skill) => {
                                        // استخدام Icons بالجمع كما فعلت في الـ Import
                                        const IconComponent = Icons[skill.icon] || Icons.Code2;
                                        const proficiency = getProficiencyLevel(skill.level);

                                        return (
                                            <div key={skill.name} className='space-y-3'>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <div className="p-2.5 bg-white/5 rounded-xl group-hover:bg-primary/10 transition-colors">
                                                            <IconComponent className='w-5 h-5 text-primary' />
                                                        </div>
                                                        <div>
                                                            <div className="text-[15px] font-semibold text-white group-hover:text-primary transition-colors">
                                                                {skill.name}
                                                            </div>
                                                            <div className="text-[11px] text-gray-500 font-medium">
                                                                {skill.experience}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${getLevelColor(skill.level)} uppercase tracking-tighter`}>
                                                        {skill.level}
                                                    </span>
                                                </div>
                                                
                                                {/* شريط التقدم */}
                                                <div className="relative h-1 bg-white/5 rounded-full overflow-hidden">
                                                    <div
                                                        className='absolute top-0 left-0 h-full bg-linear-to-r from-primary/30 via-primary to-primary rounded-full transition-all duration-1000'
                                                        // تأكد من إضافة علامة الـ % هنا لكي تظهر المساحة
                                                        style={{ width: `${proficiency}%` }}>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills;