"use client"

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { 
  Handshake, 
  Users, 
  Globe, 
  BookOpen, 
  Video, 
  MessageSquare,
  ArrowRight,
  Mail,
  Phone,
  Clock,
  CheckCircle,
  Briefcase,
  Target
} from 'lucide-react'

export default function CollaborationSection() {
  const collaborationTypes = [
    {
      icon: BookOpen,
      title: 'Образовательные проекты',
      description: 'Сотрудничество с языковыми школами и образовательными платформами',
      examples: ['Создание курсов', 'Методические материалы', 'Обучение преподавателей'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Video,
      title: 'Контент и медиа',
      description: 'Создание образовательного контента для YouTube, блогов и социальных сетей',
      examples: ['Видео-уроки', 'Подкасты', 'Статьи и гайды'],
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Globe,
      title: 'Корпоративное обучение',
      description: 'Языковые программы для сотрудников компаний',
      examples: ['Бизнес английский', 'Презентации', 'Переговоры'],
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Users,
      title: 'Мероприятия и вебинары',
      description: 'Проведение открытых уроков, мастер-классов и семинаров',
      examples: ['Вебинары', 'Мастер-классы', 'Языковые марафоны'],
      color: 'from-orange-500 to-orange-600'
    }
  ]

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'alina4lang@example.com',
      description: 'Для деловых предложений',
      color: 'text-blue-600'
    },
    {
      icon: MessageSquare,
      label: 'Telegram',
      value: '@alina4lang',
      description: 'Быстрая связь',
      color: 'text-sky-600'
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '+7 (999) 123-45-67',
      description: 'Звонки и сообщения',
      color: 'text-green-600'
    }
  ]

  const benefits = [
    { icon: Clock, text: 'Профессиональный опыт 3+ лет' },
    { icon: Target, text: 'Авторские методики обучения' },
    { icon: CheckCircle, text: 'Гибкость в планах и сроках' },
    { icon: Briefcase, text: 'Высокое качество материалов' }
  ]

  return (
    <section id="collaboration" className="py-20 px-4 bg-gradient-to-br from-muted/30 to-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 gradient-primary rounded-full opacity-5 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 gradient-secondary rounded-full opacity-5 blur-3xl" />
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
            className="inline-flex items-center gap-2 mb-4"
          >
            <Badge className="gradient-primary text-white border-0 px-4 py-2">
              <Handshake className="h-4 w-4 mr-2" />
              Сотрудничество
            </Badge>
          </motion.div>
          <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 text-gradient">
            Давайте работать вместе
          </h2>
          <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Открыта для интересных проектов и партнерства в области языкового образования
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Collaboration types - 2 columns */}
            <div className="lg:col-span-2">
              <motion.h3 
                className="text-2xl lg:text-3xl font-heading font-bold mb-8"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Направления сотрудничества
              </motion.h3>
              
              <div className="grid md:grid-cols-2 gap-6">
                {collaborationTypes.map((type, index) => (
                  <motion.div
                    key={type.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -5 }}
                  >
                    <Card className="p-6 h-full shadow-elegant hover:shadow-elegant-lg transition-all duration-300 group border-0 bg-card/80 backdrop-blur-sm">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-r ${type.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                          <type.icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                            {type.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {type.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {type.examples.map((example, i) => (
                          <Badge key={i} variant="secondary" className="text-xs bg-muted/50">
                            {example}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Contact form - 1 column */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:sticky lg:top-8"
            >
              <Card className="p-8 shadow-elegant-lg border-0 bg-card/90 backdrop-blur-sm">
                <div className="text-center mb-8">
                  <motion.div 
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center text-white shadow-elegant"
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Handshake className="h-8 w-8" />
                  </motion.div>
                  <h3 className="text-2xl font-heading font-bold mb-2">Предложить сотрудничество</h3>
                  <p className="text-muted-foreground">
                    Расскажите о вашем проекте, и я отвечу в течение 24 часов
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {contactMethods.map((method, index) => (
                    <motion.div
                      key={method.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-background/50 hover:bg-muted/50 transition-all duration-300 cursor-pointer group border border-border/50"
                    >
                      <div className={`p-2 rounded-lg bg-muted group-hover:bg-background transition-colors ${method.color}`}>
                        <method.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium font-heading">{method.label}</div>
                        <div className={`text-sm font-medium ${method.color}`}>{method.value}</div>
                        <div className="text-xs text-muted-foreground">{method.description}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button size="lg" className="w-full group h-12 shadow-elegant hover:shadow-elegant-lg transition-all duration-300">
                    Написать сейчас
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>

                <div className="mt-6 p-6 rounded-xl bg-gradient-to-br from-muted/50 to-background border border-border/50">
                  <div className="flex items-center gap-2 mb-4">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <h4 className="font-heading font-semibold">Что я предлагаю:</h4>
                  </div>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <motion.li 
                        key={index}
                        className="flex items-center gap-3 text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <benefit.icon className="h-4 w-4 text-primary flex-shrink-0" />
                        {benefit.text}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}