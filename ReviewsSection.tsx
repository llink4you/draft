"use client"

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Badge } from './ui/badge'
import { Star, Quote } from 'lucide-react'

export default function ReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: 'Мария Петрова',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b4ae?w=150&h=150&fit=crop&crop=face',
      initials: 'МП',
      role: 'Студентка',
      rating: 5,
      text: 'Алина - потрясающий преподаватель! За 6 месяцев занятий мой английский улучшился кардинально. Теперь свободно общаюсь с иностранными коллегами.',
      course: 'Деловой английский'
    },
    {
      id: 2,
      name: 'Дмитрий Козлов',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      initials: 'ДК',
      role: 'Программист',
      rating: 5,
      text: 'Индивидуальный подход и современные методики обучения. Особенно понравились интерактивные задания. Рекомендую всем!',
      course: 'Технический английский'
    },
    {
      id: 3,
      name: 'Анна Сидорова',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      initials: 'АС',
      role: 'Дизайнер',
      rating: 5,
      text: 'Отличная подача материала, всегда интересные уроки. Алина умеет объяснить сложные вещи простым языком.',
      course: 'Общий курс'
    },
    {
      id: 4,
      name: 'Игорь Волков',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      initials: 'ИВ',
      role: 'Менеджер',
      rating: 5,
      text: 'Прошел курс подготовки к IELTS. Результат превзошел ожидания - получил 7.5 баллов! Спасибо за профессионализм.',
      course: 'Подготовка к IELTS'
    },
    {
      id: 5,
      name: 'Елена Морозова',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face',
      initials: 'ЕМ',
      role: 'Врач',
      rating: 5,
      text: 'Гибкое расписание и качественные уроки. Алина всегда готова помочь и ответить на вопросы даже после занятий.',
      course: 'Медицинский английский'
    },
    {
      id: 6,
      name: 'Андрей Смирнов',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      initials: 'АС',
      role: 'Студент',
      rating: 5,
      text: 'Занимаюсь уже год, прогресс очевиден. Особенно ценю практический подход и живое общение на занятиях.',
      course: 'Разговорный английский'
    }
  ]

  return (
    <section id="reviews" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Отзывы студентов</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Что говорят мои ученики о результатах обучения
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="p-6 h-full flex flex-col hover:shadow-lg transition-all duration-300 relative">
                <div className="absolute top-4 right-4 opacity-10">
                  <Quote className="h-8 w-8" />
                </div>
                
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12 ring-2 ring-background shadow-lg">
                    <AvatarImage src={review.avatar} alt={review.name} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold">{review.name}</h4>
                    <p className="text-sm text-muted-foreground">{review.role}</p>
                  </div>
                  
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                <Badge variant="secondary" className="mb-4 self-start text-xs">
                  {review.course}
                </Badge>

                <blockquote className="text-sm leading-relaxed text-muted-foreground flex-1 relative z-10">
                  "{review.text}"
                </blockquote>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 max-w-2xl mx-auto">
            <div className="flex justify-center mb-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-2">4.9 из 5 звезд</h3>
            <p className="text-muted-foreground">
              На основе 500+ отзывов довольных студентов
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}