"use client"

import { motion } from 'motion/react'
import { Button } from './ui/button'
import { ArrowRight, Star, Sparkles, TrendingUp, Users } from 'lucide-react'
import alinaPhoto from 'figma:asset/2417b1456bcdff84177b9d291a86c304f81692c9.png'

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.querySelector('#collaboration')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToPricing = () => {
    const element = document.querySelector('#pricing')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 -left-20 w-96 h-96 gradient-primary rounded-full opacity-5 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 gradient-secondary rounded-full opacity-5 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-3/4 left-1/4 w-64 h-64 gradient-accent rounded-full opacity-5 blur-2xl animate-pulse" style={{ animationDelay: '4s' }} />
      </div>

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            {/* Trust indicators */}
            <motion.div 
              className="flex items-center gap-2 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground ml-2 font-medium">500+ довольных учеников</span>
              <div className="ml-4 flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-full text-xs font-medium">
                <TrendingUp className="h-3 w-3" />
                95% успеха
              </div>
            </motion.div>
            
            {/* Main heading */}
            <motion.h1 
              className="text-5xl lg:text-7xl font-heading font-extrabold mb-8 leading-none"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className="text-gradient">Изучай языки</span>
              <br />
              <span className="text-foreground">с удовольствием</span>
              <motion.div
                className="inline-block ml-2"
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Sparkles className="h-12 w-12 text-primary" />
              </motion.div>
            </motion.h1>
            
            {/* Description */}
            <motion.p 
              className="text-xl lg:text-2xl text-muted-foreground mb-10 leading-relaxed font-body max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Персональный подход к изучению иностранных языков. 
              Современные методики, интерактивные занятия и быстрые результаты.
            </motion.p>
            
            {/* CTA buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  size="lg" 
                  onClick={scrollToContact} 
                  className="group h-14 px-8 text-lg shadow-elegant hover:shadow-elegant-lg transition-all duration-300"
                >
                  Записаться на урок
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={scrollToPricing}
                  className="h-14 px-8 text-lg border-2 hover:bg-accent/50 transition-all duration-300"
                >
                  Посмотреть тарифы
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              {[
                { icon: TrendingUp, value: '3+', label: 'Года опыта', color: 'text-blue-600' },
                { icon: Users, value: '500+', label: 'Учеников', color: 'text-emerald-600' },
                { icon: Sparkles, value: '95%', label: 'Результат', color: 'text-purple-600' }
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="text-center group"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${stat.color} bg-background shadow-elegant mb-3 group-hover:shadow-elegant-lg transition-all duration-300`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div className="text-3xl font-bold text-foreground font-heading">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative z-10">
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 1, -1, 0]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
                className="relative"
              >
                <div className="relative overflow-hidden rounded-3xl shadow-elegant-lg">
                  <img
                    src={alinaPhoto}
                    alt="Alina4lang - профессиональный преподаватель языков"
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  
                  {/* Floating badge */}
                  <motion.div
                    className="absolute top-6 right-6 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-elegant"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium">Онлайн</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Decorative elements */}
            <motion.div 
              className="absolute -top-8 -left-8 w-24 h-24 gradient-primary rounded-3xl opacity-20 blur-xl"
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0]
              }}
              transition={{ 
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute -bottom-8 -right-8 w-32 h-32 gradient-secondary rounded-3xl opacity-20 blur-xl"
              animate={{ 
                scale: [1.2, 1, 1.2],
                rotate: [90, 0, 90]
              }}
              transition={{ 
                duration: 12,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute top-1/2 -right-12 w-16 h-16 gradient-accent rounded-2xl opacity-20 blur-lg"
              animate={{ 
                y: [0, -20, 0],
                x: [0, 10, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Floating icons */}
            {[
              { icon: '🇬🇧', top: '10%', left: '-10%', delay: 0 },
              { icon: '🇩🇪', top: '60%', left: '-15%', delay: 1 },
              { icon: '🇫🇷', top: '20%', right: '-10%', delay: 2 },
              { icon: '🇪🇸', bottom: '20%', right: '-15%', delay: 3 }
            ].map((flag, index) => (
              <motion.div
                key={index}
                className="absolute w-12 h-12 bg-white dark:bg-gray-800 rounded-2xl shadow-elegant flex items-center justify-center text-2xl"
                style={{ 
                  top: flag.top, 
                  left: flag.left, 
                  right: flag.right, 
                  bottom: flag.bottom 
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  delay: flag.delay,
                  duration: 0.5,
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                {flag.icon}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}