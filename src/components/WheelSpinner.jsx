import React, { useState } from 'react'
import { Wheel } from 'react-custom-roulette'

import Button from './Button'
import PrizeModal from './PrizeModal'
import { wheelData } from '../assets/constant/data'
import { useListRewards } from '@/assets/hooks/useListRewards'

const WheelSpinner = () => {
  const { setListRewards } = useListRewards()

  const [isSpinning, setIsSpinning] = useState(false)
  const [prizeIndex, setPrizeIndex] = useState(0)
  const [showPrizeModal, setShowPrizeModal] = useState(false)

  const getWeightedRandomIndex = (items) => {
    const totalWeight = items.reduce((sum, item) => sum + item.rate, 0)
    let random = Math.random() * totalWeight

    for (let i = 0; i < items.length; i++) {
      if (random < items[i].rate) {
        return i
      }
      random -= items[i].rate
    }

    return 0
  }

  const handleSpin = () => {
    const index = getWeightedRandomIndex(wheelData)
    setPrizeIndex(index)
    setIsSpinning(true)
  }

  const handleStopSpinning = () => {
    setTimeout(() => {
      setShowPrizeModal(true)
      setIsSpinning(false)
    }, 100)

    setListRewards((prev) => {
      const exist = prev.some((item) => item.id === wheelData[prizeIndex].id)
      if (exist) {
        return prev.map((item) => ({
          ...item,
          amount:
            item.id === wheelData[prizeIndex].id ? item.amount + 1 : item.amount
        }))
      } else {
        return [...prev, { ...wheelData[prizeIndex], amount: 1 }]
      }
    })
  }

  return (
    <div className='flex flex-col items-center justify-center gap-6 m-auto'>
      <PrizeModal
        open={showPrizeModal}
        onOpenChange={setShowPrizeModal}
        content={wheelData[prizeIndex].option}
      />

      <Wheel
        mustStartSpinning={isSpinning}
        prizeNumber={prizeIndex}
        data={wheelData}
        onStopSpinning={handleStopSpinning}
        startingOptionIndex={0}
        disableInitialAnimation={true}
        innerBorderWidth={2}
        outerBorderWidth={1}
        innerBorderColor='white'
        outerBorderColor='white'
        radiusLineColor='white'
        radiusLineWidth={2}
        spinDuration={0.6}
        fontSize={14}
        backgroundColors={[
          '#B2BEB5',
          '#EF4444',
          '#F97316',
          '#FACC15',
          '#22C55E',
          '#3B82F6'
        ]}
      />

      <Button onClick={handleSpin} disabled={isSpinning}>
        {!isSpinning ? 'Spin the Wheel' : 'Spinning...'}
      </Button>
    </div>
  )
}

export default WheelSpinner
