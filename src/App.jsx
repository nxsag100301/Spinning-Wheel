import './App.css'
import Home from './pages/Home'
import ListRewardsProvider from './context/ListRewardsProvider'

function App() {
  return (
    <ListRewardsProvider>
      <Home />
    </ListRewardsProvider>
  )
}

export default App
