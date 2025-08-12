"use client"

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Badge } from './ui/badge'
import { GraduationCap, Award, Users, Heart, Star, BookOpen, Globe, Target } from 'lucide-react'

export default function AboutSection() {
  const achievements = [
    {
      icon: GraduationCap,
      title: 'Образование',
      description: 'Лингвистический университет, магистр филологии',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Award,
      title: 'Сертификаты',
      description: 'TESOL, CELTA, международные сертификаты',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Users,
      title: 'Опыт',
      description: '3+ года преподавания онлайн и офлайн',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Heart,
      title: 'Подход',
      description: 'Индивидуальный подход к каждому ученику',
      color: 'from-rose-500 to-rose-600'
    }
  ]

  const skills = [
    { lang: 'Английский', level: 'C2', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' },
    { lang: 'Немецкий', level: 'C1', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    { lang: 'Французский', level: 'B2', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400' },
    { lang: 'Итальянский', level: 'B1', color: 'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' },
    { lang: 'Испанский', level: 'A2', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400' }
  ]

  const features = [
    { icon: BookOpen, text: 'Современные методики обучения' },
    { icon: Globe, text: 'Международный опыт' },
    { icon: Target, text: 'Достижение целей студентов' },
    { icon: Star, text: 'Высокие результаты' }
  ]

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 w-72 h-72 gradient-primary rounded-full opacity-5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 gradient-secondary rounded-full opacity-5 blur-3xl" />
      </div>

      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white shadow-elegant">
              <Heart className="h-6 w-6" />
            </div>
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient">Обо мне</h2>
          <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Привет! Я Алина, и я помогаю людям открывать мир через изучение языков
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Story card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 shadow-elegant-lg border-0 bg-card/80 backdrop-blur-sm">
              <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-6">Моя история</h3>
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Изучение языков стало моей страстью еще в университете. За годы практики 
                  я разработала уникальную методику, которая помогает студентам быстро 
                  преодолевать языковые барьеры и достигать своих целей.
                </p>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Мой подход основан на практическом применении знаний, интерактивных 
                  занятиях и создании комфортной атмосферы для изучения.
                </p>
                
                {/* Features */}
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <feature.icon className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium">{feature.text}</span>
                    </motion.div>
                  ))}
                </div>
                
                {/* Languages */}
                <div className="mt-8">
                  <h4 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    Мои языки:
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {skills.map((skill, index) => (
                      <motion.div
                        key={skill.lang}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Badge className={`px-3 py-2 font-medium ${skill.color} border-0`}>
                          {skill.lang} ({skill.level})
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="p-6 shadow-elegant hover:shadow-elegant-lg transition-all duration-300 group border-0 bg-card/80 backdrop-blur-sm">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      className={`p-4 rounded-xl bg-gradient-to-r ${achievement.color} text-white shadow-elegant`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <achievement.icon className="h-6 w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                        {achievement.title}
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="p-6 gradient-primary text-white shadow-elegant-lg border-0">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-heading font-bold mb-1">3+</div>
                    <div className="text-sm opacity-90">Года опыта</div>
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-bold mb-1">500+</div>
                    <div className="text-sm opacity-90">Студентов</div>
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-bold mb-1">95%</div>
                    <div className="text-sm opacity-90">Успеха</div>
                  </div>
                  <div>
                    <div className="text-3xl font-heading font-bold mb-1">5</div>
                    <div className="text-sm opacity-90">Языков</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}