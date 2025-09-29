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
        imagem="https://i.scdn.co/image/ab67616d0000b2730c8ac83035e9588e8ad34b90"
        />
      <MusicCard 
        musica="Do I wanna know" 
        artista="Artic Monkeys" 
        album="AM" 
        ano="2013" 
        imagem="https://upload.wikimedia.org/wikipedia/pt/9/96/Capa-AM_%28oficial%29.jpeg"
        />
      <MusicCard 
        musica="Arabella" 
        artista="Artic Monkeys" 
        album="AM" 
        ano="2013" 
        imagem="https://upload.wikimedia.org/wikipedia/pt/9/96/Capa-AM_%28oficial%29.jpeg"
        />
    </main>
    </>
  )
}

export default App
