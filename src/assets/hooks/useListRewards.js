import { useContext } from 'react'

import { ListRewardsContext } from '@/context/ListRewardsContext'

export const useListRewards = () => useContext(ListRewardsContext)
