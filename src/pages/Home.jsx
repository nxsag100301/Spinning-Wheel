import React from 'react'

import Container from '@/components/Container'
import WheelSpinner from '@/components/WheelSpinner'
import { ListRewards } from '@/components/ListRewards'
import BackgroundImage from '../assets/images/background.jpg'
import { useListRewards } from '@/assets/hooks/useListRewards'

const Home = () => {
  const { listRewards } = useListRewards()

  return (
    <div
      className='h-dvh bg-cover bg-center'
      style={{ backgroundImage: `url(${BackgroundImage})` }}
    >
      <Container className='flex pt-20 h-full my-auto'>
        <WheelSpinner />
        <ListRewards listRewards={listRewards} />
      </Container>
    </div>
  )
}

export default Home
