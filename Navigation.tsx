"use client"

import { useState, useEffect } from 'react'
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet'
import { Switch } from './ui/switch'
import { Menu, Sun, Moon, Instagram, MessageCircle, Music, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

interface NavigationProps {
  isDarkMode: boolean
  toggleTheme: () => void
}

export default function Navigation({ isDarkMode, toggleTheme }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Главная', href: '#hero' },
    { name: 'Обо мне', href: '#about' },
    { name: 'Тарифы', href: '#pricing' },
    { name: 'Материалы', href: '#materials' },
    { name: 'Курс', href: '#course' },
    { name: 'Отзывы', href: '#reviews' },
    { name: 'Сотрудничество', href: '#collaboration' }
  ]

  const socialLinks = [
    { icon: Instagram, href: '#', name: 'Instagram', color: 'bg-gradient-to-r from-pink-500 to-rose-500' },
    { icon: MessageCircle, href: '#', name: 'Telegram', color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
    { icon: Music, href: '#', name: 'TikTok', color: 'bg-gradient-to-r from-gray-800 to-gray-900' }
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-elegant' 
          : 'bg-background/80 backdrop-blur-md border-b border-border/50'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="h-8 w-8 text-primary" />
            </motion.div>
            <h1 className="text-2xl lg:text-3xl font-heading font-bold text-gradient">
              Alina4lang
            </h1>
          </motion.div>

          <div className="flex items-center gap-6">
            {/* Theme toggle */}
            <motion.div 
              className="flex items-center gap-3 p-2 rounded-xl bg-muted/50"
              whileHover={{ scale: 1.05 }}
            >
              <Sun className={`h-4 w-4 transition-colors ${!isDarkMode ? 'text-orange-500' : 'text-muted-foreground'}`} />
              <Switch 
                checked={isDarkMode} 
                onCheckedChange={toggleTheme}
                className="data-[state=checked]:bg-primary"
              />
              <Moon className={`h-4 w-4 transition-colors ${isDarkMode ? 'text-blue-500' : 'text-muted-foreground'}`} />
            </motion.div>

            {/* Menu button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger className="relative group">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary text-primary-foreground shadow-elegant hover:shadow-elegant-lg transition-all duration-300"
                >
                  <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Menu className="h-6 w-6" />
                  </motion.div>
                </motion.div>
              </SheetTrigger>
              
              <SheetContent side="right" className="w-80 p-0 border-l border-border bg-background/95 backdrop-blur-xl">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="p-6 border-b border-border">
                    <div className="flex items-center gap-3 mb-6">
                      <Sparkles className="h-6 w-6 text-primary" />
                      <h2 className="text-xl font-heading font-bold">Навигация</h2>
                    </div>
                    
                    {/* Social links */}
                    <div className="flex justify-center gap-4">
                      {socialLinks.map((social, index) => (
                        <motion.a
                          key={social.name}
                          href={social.href}
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className={`w-12 h-12 rounded-xl ${social.color} flex items-center justify-center text-white shadow-elegant hover:shadow-elegant-lg transition-all duration-300`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <social.icon className="h-5 w-5" />
                        </motion.a>
                      ))}
                    </div>
                  </div>

                  {/* Navigation items */}
                  <div className="flex-1 p-6">
                    <div className="space-y-2">
                      {navItems.map((item, index) => (
                        <motion.button
                          key={item.name}
                          onClick={() => scrollToSection(item.href)}
                          className="w-full text-left p-4 rounded-xl hover:bg-accent/50 transition-all duration-300 group font-medium"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileHover={{ x: 5 }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="group-hover:text-primary transition-colors">
                              {item.name}
                            </span>
                            <motion.div
                              initial={{ opacity: 0 }}
                              whileHover={{ opacity: 1, x: 5 }}
                              className="text-primary"
                            >
                              →
                            </motion.div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="p-6 border-t border-border">
                    <div className="text-center text-sm text-muted-foreground">
                      <p className="font-medium mb-1">Alina4lang</p>
                      <p>Изучай языки с удовольствием</p>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}