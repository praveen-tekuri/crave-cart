import './App.scss'
import Header from './components/Header'
import ResContainer from './components/ResContainer'

function App() {
  return (
    <div className="app">
      <Header/>
      <div className="main">
          <ResContainer/>
      </div>
    </div>
  )
}

export default App
