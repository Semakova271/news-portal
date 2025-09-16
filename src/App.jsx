import Header from './components/Header'
import SearchBar from './components/SearchBar'
import MainContent from './components/MainContent'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <SearchBar />
      <MainContent />
      <Footer />
    </div>
  )
}

export default App