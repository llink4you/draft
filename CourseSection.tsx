"use client"

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { 
  PlayCircle, 
  Clock, 
  Users, 
  Award, 
  CheckCircle, 
  Star,
  ArrowRight 
} from 'lucide-react'

export default function CourseSection() {
  const courseFeatures = [
    'Структурированная программа обучения',
    'Интерактивные задания и тесты',
    'Личная обратная связь от преподавателя',
    'Сертификат о прохождении курса',
    'Доступ к материалам на 12 месяцев',
    'Закрытое сообщество студентов'
  ]

  const courseStats = [
    { icon: Users, value: '200+', label: 'Студентов' },
    { icon: Clock, value: '40', label: 'Уроков' },
    { icon: Star, value: '4.9', label: 'Рейтинг' },
    { icon: Award, value: '95%', label: 'Завершили курс' }
  ]

  return (
    <section id="course" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600">
            Новый курс
          </Badge>
          <h2 className="text-4xl font-bold mb-4">Интенсивный курс английского</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Комплексная программа изучения английского языка от нуля до уверенного уровня
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-600/10 to-transparent rounded-full -translate-y-16 translate-x-16" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      <PlayCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">English Mastery</h3>
                      <p className="text-muted-foreground">от начального до продвинутого</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {courseStats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-center p-4 rounded-lg bg-background"
                      >
                        <div className="flex justify-center mb-2">
                          <stat.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-8">
                    {courseFeatures.map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h4 className="text-2xl font-bold mb-4">
                  Что вас ждет в курсе?
                </h4>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Полноценный курс английского языка, построенный по международным 
                  стандартам обучения. Каждый урок включает теорию, практические 
                  задания и разговорную практику.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20">
                    <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                      1
                    </div>
                    <div>
                      <h5 className="font-semibold">Основы и грамматика</h5>
                      <p className="text-sm text-muted-foreground">
                        Изучение базовых правил и структур языка
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-purple-50 dark:bg-purple-950/20">
                    <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-bold">
                      2
                    </div>
                    <div>
                      <h5 className="font-semibold">Словарный запас</h5>
                      <p className="text-sm text-muted-foreground">
                        Расширение лексики по тематикам
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 rounded-lg bg-green-50 dark:bg-green-950/20">
                    <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center text-sm font-bold">
                      3
                    </div>
                    <div>
                      <h5 className="font-semibold">Разговорная практика</h5>
                      <p className="text-sm text-muted-foreground">
                        Отработка произношения и беглости речи
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center lg:text-left">
                <div className="mb-6">
                  <div className="text-4xl font-bold mb-2">
                    <span className="text-muted-foreground line-through text-2xl mr-2">15,000₽</span>
                    9,990₽
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Акция действует до конца месяца
                  </p>
                </div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="group w-full lg:w-auto">
                    Записаться на курс
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
                
                <p className="text-xs text-muted-foreground mt-2">
                  30-дневная гарантия возврата денег
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}