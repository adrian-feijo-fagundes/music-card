import "./MusicCard.css"

const MusicCard = ({musica, artista, album, ano, imagem}) => {
    return (
        <article className="msc-card">
            
            <img src={imagem} alt={musica} className="msc-imagem"/>
            
            <div className="msc-cabecalho">

                <div className="msc-info">
                    <h3 className="msc-nome">{musica}</h3>
                    <h3 className="msc-etiqueta">{artista}</h3>
                </div>

                <div className="msc-meta">
                    <span><strong>Album: {album} </strong></span>
                    <span><strong>Ano: {ano} </strong></span>
                </div>
            </div>
        </article>
    )
}

export default MusicCard