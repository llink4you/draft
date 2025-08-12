"use client"

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { BookOpen, Video, Headphones, FileText, Download, ExternalLink } from 'lucide-react'

export default function MaterialsSection() {
  const materials = [
    {
      icon: BookOpen,
      title: 'Учебные пособия',
      description: 'Авторские методики и упражнения для эффективного изучения',
      type: 'PDF',
      level: 'Все уровни',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Video,
      title: 'Видео-уроки',
      description: 'Интерактивные видео с объяснениями сложных тем',
      type: 'Видео',
      level: 'A1-B2',
      color: 'from-purple-600 to-pink-600'
    },
    {
      icon: Headphones,
      title: 'Аудио-материалы',
      description: 'Записи для тренировки произношения и восприятия',
      type: 'MP3',
      level: 'B1-C2',
      color: 'from-green-600 to-emerald-600'
    },
    {
      icon: FileText,
      title: 'Тесты и упражнения',
      description: 'Практические задания для закрепления материала',
      type: 'Интерактив',
      level: 'A2-C1',
      color: 'from-orange-600 to-red-600'
    }
  ]

  return (
    <section id="materials" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Полезные материалы</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Дополнительные ресурсы для самостоятельного изучения и практики
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {materials.map((material, index) => (
            <motion.div
              key={material.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 group">
                <div className={`p-4 rounded-lg bg-gradient-to-r ${material.color} text-white mb-4 inline-block group-hover:scale-110 transition-transform`}>
                  <material.icon className="h-6 w-6" />
                </div>
                
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {material.type}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {material.level}
                  </Badge>
                </div>
                
                <h3 className="font-semibold mb-3 group-hover:text-primary transition-colors">
                  {material.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {material.description}
                </p>
                
                <div className="flex gap-2 mt-auto">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Download className="h-3 w-3 mr-1" />
                    Скачать
                  </Button>
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="h-3 w-3" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Card className="p-8 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
            <h3 className="text-2xl font-bold mb-4">
              Хотите получить доступ ко всем материалам?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Подпишитесь на обновления и получите доступ к эксклюзивным материалам
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="group">
                Получить материалы
                <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}