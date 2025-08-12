"use client"

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion'
import { Check, Star, Zap, Crown } from 'lucide-react'

export default function PricingSection() {
  const plans = [
    {
      id: 'basic',
      name: 'Базовый',
      icon: Check,
      price: '2000',
      period: 'урок',
      description: 'Идеально для начинающих',
      popular: false,
      features: [
        'Индивидуальные занятия 60 минут',
        'Материалы для изучения',
        'Домашние задания',
        'Поддержка в чате',
        'Отчет о прогрессе'
      ],
      details: 'Базовый тариф подходит для студентов, которые только начинают изучать язык или хотят восстановить забытые знания. Занятия проходят в комфортном темпе с акцентом на основы грамматики и лексики.'
    },
    {
      id: 'standard',
      name: 'Стандарт',
      icon: Star,
      price: '3500',
      period: 'урок',
      description: 'Для активного изучения',
      popular: true,
      features: [
        'Все из тарифа Базовый',
        'Разговорная практика',
        'Тематические занятия',
        'Подготовка к экзаменам',
        'Дополнительные материалы',
        'Гибкий график'
      ],
      details: 'Стандартный тариф включает интенсивную разговорную практику и специализированные занятия по различным темам. Идеально подходит для студентов среднего уровня, которые хотят значительно улучшить свои навыки.'
    },
    {
      id: 'premium',
      name: 'Премиум',
      icon: Crown,
      price: '5000',
      period: 'урок',
      description: 'Максимальный результат',
      popular: false,
      features: [
        'Все из тарифа Стандарт',
        'Занятия 90 минут',
        'Персональная программа',
        'Круглосуточная поддержка',
        'Дополнительные практические задания',
        'Сертификат по окончанию курса'
      ],
      details: 'Премиум тариф - это максимальное погружение в изучение языка с персональным подходом. Включает расширенные занятия, индивидуальную программу обучения и постоянную поддержку преподавателя.'
    }
  ]

  const scrollToContact = () => {
    const element = document.querySelector('#collaboration')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="pricing" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Тарифы</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Выберите подходящий тариф для достижения ваших целей в изучении языка
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem value={plan.id} className="border-none">
                  <Card className={`overflow-hidden ${plan.popular ? 'ring-2 ring-primary shadow-lg' : ''}`}>
                    {plan.popular && (
                      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center py-2 px-4">
                        <Badge className="bg-white text-primary">Популярный</Badge>
                      </div>
                    )}
                    
                    <AccordionTrigger className="hover:no-underline p-8 pb-4">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-4 text-left">
                          <div className={`p-3 rounded-lg ${
                            plan.popular 
                              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white' 
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            <plan.icon className="h-6 w-6" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold">{plan.name}</h3>
                            <p className="text-muted-foreground">{plan.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold">{plan.price}₽</div>
                          <div className="text-sm text-muted-foreground">за {plan.period}</div>
                        </div>
                      </div>
                    </AccordionTrigger>
                    
                    <AccordionContent className="px-8 pb-8">
                      <div className="grid md:grid-cols-2 gap-8 mt-6">
                        <div>
                          <h4 className="font-semibold mb-4">Что включено:</h4>
                          <ul className="space-y-3">
                            {plan.features.map((feature, featureIndex) => (
                              <li key={featureIndex} className="flex items-center gap-3">
                                <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                                <span className="text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-4">Подробности:</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                            {plan.details}
                          </p>
                          
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button 
                              className="w-full" 
                              variant={plan.popular ? "default" : "outline"}
                              onClick={scrollToContact}
                            >
                              Выбрать тариф
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </AccordionContent>
                  </Card>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}