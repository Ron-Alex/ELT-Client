import './App.css'
import NavBar from './components/navbar'
import PlatformPicker from './components/PlatformPicker'
import { ThemeProvider } from "@/components/theme-provider"
import FilterPicker from './components/FilterPicker'
import ArticleView from './components/ArticleView'
import { dbManager } from './dbmanager'
import { useEffect, useState } from 'react'

function App() {
  
  const [manager] = useState(() => new dbManager());
  const [curArticles, setArticles] = useState(null);

  const [platforms, setPlatforms] = useState<string[]>([]); //useState is generic -> Give it type otherwise it is never[]
  const [filters, setFilers] = useState<string[]>([]);

  useEffect(() => {
    manager.pullArticles().then((data) => {
      setArticles(data);
    })  
  }, [manager])
  
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div id='web_App'>
        <NavBar />
        <PlatformPicker platforms={platforms} setPlatforms={setPlatforms}/>
        <FilterPicker/>
        <ArticleView articles={curArticles}/>
      </div>
    </ThemeProvider>
  )
}

export default App
