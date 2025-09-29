import './App.css'
import MusicCard from './components/MusicCard'

function App() {

  return (
    <> 
      {/* Comentário Maluco */}
    <main>

      <MusicCard 
        musica="505" 
        artista="Artic Monkeys" 
        album="Favourite Worst Nightmare" 
        ano="2007" 
        imagem="./src/assets/album-2.webp"
        />
      <MusicCard 
        musica="Do I wanna know" 
        artista="Artic Monkeys" 
        album="AM" 
        ano="2013" 
        imagem="./src/assets/album-5.webp"
        />
      <MusicCard 
        musica="Arabella" 
        artista="Artic Monkeys" 
        album="AM" 
        ano="2013" 
        imagem="./src/assets/album-5.webp"
        />
    </main>
    </>
  )
}

export default App
