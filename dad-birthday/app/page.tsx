'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

type Slide = {
  type: 'image' | 'video'
  src: string
  title: string
  subtitle: string
  duration?: number
}

const slides: Slide[] = [
  {
    type: 'video',
    src: '/videos/old.mp4',
    title: 'Молодой я',
    subtitle: 'Привет из прошлого 👋',
  },
  {
    type: 'video',
    src: '/videos/navy_father.mp4',
    title: 'Кто-то…',
    subtitle: 'Хочет тебя поздравить 🎉',
  },
  {
    type: 'image',
    src: '/images/archie.jpeg',
    title: 'Владелец',
    subtitle: 'С днём рождения, гав-гав!',
  },
  {
    type: 'image',
    src: '/images/baby_sister.jpeg',
    title: 'Папа',
    subtitle: 'Я хочу тебе сказать...',
  },
  {
    type: 'image',
    src: '/images/father_and_sister.jpeg',
    title: 'Мой любимый Папа',
    subtitle: 'С 60-летием 🎉',
  },
  {
    type: 'image',
    src: '/images/sister_father.jpeg',
    title: 'И пап',
    subtitle: 'Желаю тебе здоровья, чтобы прожить ещё 60 лет!',
  },
  {
    type: 'image',
    src: '/images/me_baby_father.jpeg',
    title: 'Папа',
    subtitle: 'С Днём Рождения',
  },
  {
    type: 'image',
    src: '/images/father_me.jpeg',
    title: 'Пап',
    subtitle: 'Желаю, чтобы все твои мечты сбылись',
  },
  {
    type: 'image',
    src: '/images/parent_marriege.jpeg',
    title: 'Терещенкa',
    subtitle: 'С Юбилеeм 🎉',
  },
  {
    type: 'image',
    src: '/images/young_mom_father.jpeg',
    title: 'Virs',
    subtitle: 'Желаю много денег и здоровья❤️',
  },
  {
    type: 'image',
    src: '/images/father_mom_3.jpeg',
    title: 'И',
    subtitle: 'не забывай принимать витамины',
  },
  {
    type: 'image',
    src: '/images/father_mom.jpeg',
    title: 'Дорогой сынок',
    subtitle: 'С днём рождения, желаю тебе всего наилучшего',
  },
  {
    type: 'image',
    src: '/images/father_and_young_fathers_sister.jpeg',
    title: 'Дорогой братишка',
    subtitle: 'С 60-летним юбилеем 🎉',
  },
  {
    type: 'image',
    src: '/images/fathers_sister.jpeg',
    title: 'И',
    subtitle: 'Желаю тебе здоровья, силы и счастья',
  },
  {
    type: 'image',
    src: '/images/father_fam.jpeg',
    title: 'Дорогой сын',
    subtitle: 'С днём рождения, желаю тебе всего наилучшего 🎉',
  },
  {
    type: 'image',
    src: '/images/pinky.jpeg',
    title: 'Мой человек',
    subtitle:
      'С 60-летним юбилеем, желаю тебе быть самым счастливым человеком 🎉',
  },
  {
    type: 'video',
    src: '/videos/father.mp4',
    title: 'А теперь немного фотографий',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/father_flower.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/father_in_military.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/father_mom_2.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/father_mom_4.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/father.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/god_mother_and_father.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/me_baby_and_parents.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/me_parents.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/me_sister.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/mom_father.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/sister_me.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/sisters_prom.jpeg',
    title: '',
    subtitle: '',
  },
  {
    type: 'image',
    src: '/images/fam_photo.jpeg',
    title: 'Ещё раз',
    subtitle: 'С днём рождения, мы тебя любим ❤️🎉',
  },
]

export default function HomePage() {
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Slide auto-advance for images
  useEffect(() => {
    const currentSlide = slides[index]

    if (currentSlide.type === 'image') {
      const timer = setTimeout(() => {
        setIndex((prev) => (prev + 1) % slides.length)
      }, currentSlide.duration || 6000)

      return () => clearTimeout(timer)
    }
  }, [index])

  // Fade-in music
  const startExperience = async () => {
    if (!audioRef.current) return

    setStarted(true)

    audioRef.current.volume = 0
    await audioRef.current.play()

    let volume = 0

    const fade = setInterval(() => {
      if (!audioRef.current) return

      volume += 0.05

      if (volume >= 1) {
        audioRef.current.volume = 1
        clearInterval(fade)
      } else {
        audioRef.current.volume = Math.min(volume, 1)
      }
    }, 200)
  }

  return (
    <div
      className='relative w-screen h-screen bg-black overflow-hidden'
      onClick={!started ? startExperience : undefined}
    >
      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src='/audio/audio.mp3' />
      </audio>

      {/* Start Overlay */}
      {!started && (
        <div className='absolute inset-0 z-50 flex items-center justify-center bg-black text-white text-3xl cursor-pointer'>
          Нажмите, чтобы начать 🎉
        </div>
      )}

      {/* Slideshow */}
      <AnimatePresence mode='wait'>
        {started && slides[index] && (
          <motion.div
            key={index}
            className='absolute inset-0 flex items-center justify-center'
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1 }}
          >
            {slides[index].type === 'video' ? (
              <video
                src={slides[index].src}
                autoPlay
                muted
                playsInline
                onEnded={() => setIndex((i) => (i + 1) % slides.length)}
                className='max-w-full max-h-full object-contain'
              />
            ) : (
              <Image
                src={slides[index].src}
                alt={slides[index].title}
                width={1920}
                height={1080}
                className='max-w-full max-h-full object-contain'
              />
            )}

            <div className='absolute inset-0 bg-black/30' />

            <motion.div
              className='absolute bottom-24 left-10 md:left-20 text-white text-center md:text-left'
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className='text-5xl md:text-6xl font-bold drop-shadow-lg'>
                {slides[index].title}
              </h1>
              <p className='text-2xl md:text-3xl mt-3 drop-shadow-md'>
                {slides[index].subtitle}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
