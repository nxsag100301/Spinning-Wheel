import { useState } from 'react'

import { ListRewardsContext } from './ListRewardsContext'

const ListRewardsProvider = ({ children }) => {
  const [listRewards, setListRewards] = useState([])
  return (
    <ListRewardsContext.Provider value={{ listRewards, setListRewards }}>
      {children}
    </ListRewardsContext.Provider>
  )
}

export default ListRewardsProvider
