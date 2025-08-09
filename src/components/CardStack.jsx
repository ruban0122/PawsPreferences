import React from 'react'
import Card from './Card'
import { AnimatePresence, motion } from 'framer-motion'

export default function CardStack({ deck, onSwipeTop }) {
  
  const visible = deck.slice(0, 6) 
  return (
    <div className="stage" role="region" aria-label="Cat cards">
      <AnimatePresence initial={false}>
        {visible.map((cat, i) => {
          const idx = i
          // stack offset
          const scale = 1 - idx * 0.04
          const translateY = idx * 12
          return (
            <motion.div
              key={cat.url}
              style={{ zIndex: 1000 - idx }}
              initial={{ scale, y: translateY, opacity: 0.95 }}
              animate={{ scale, y: translateY, opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card
                cat={cat}
                index={idx}
                onSwipe={(dir) => {
                  onSwipeTop(dir)
                }}
              />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
