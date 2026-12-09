import {useEffect} from "react"
import {useLoaderData} from "react-router-dom"
import '../css/raza.css'
import Galeria from "../components/Galeria.jsx"
import {librasAKg, pulgadasACm} from "../utils/unidades.js"
import Puntuacion from "../components/Puntuacion.jsx"
import {ESTILOS_PELO, GRUPOS, PERSONALIDAD, TEXTURAS_PELO, traducir} from "../utils/traducciones.js"

/**
 * Componente que muestra la página de una raza
 * @returns {JSX.Element}
 * @constructor
 */
export default function Raza() {

    const {raza} = useLoaderData()

    const nombre = raza.general.name
    const imagenes = [
        {src: raza.images.large.indoors, alt: `${nombre} en casa`},
        {src: raza.images.large.outdoors, alt: `${nombre} al aire libre`},
        {src: raza.images.large.studio, alt: `${nombre} en estudio`},
    ]

    useEffect(() => {
        document.title = `${nombre} | La Web del Perro`
        return () => {
            document.title = 'La Web del Perro'
        }
    }, [nombre])

    return (
        <>
            <div id='area1'>
                <div className="carta-texto-raza">
                    <h1>{nombre}</h1>
                    <p className="subtitulo-raza">{raza.general.shortDescription}</p>
                    <p>{raza["general"]["longDescription"]}</p>
                </div>
            </div>
            <div id='area2'>

                <div className='estadisticas-raza'>
                    <div className="seccion-raza">
                        <h3>General</h3>
                        <p><span className="negrita-raza">Grupo:</span> {traducir(GRUPOS, raza.general.group)}</p>
                        <p><span
                            className="negrita-raza">Personalidad:</span> {raza.general.personalityTraits.map(rasgo => traducir(PERSONALIDAD, rasgo)).join(', ')}
                        </p>
                        <p><span className="negrita-raza">Popularidad:</span> <Puntuacion valor={raza["general"]["popularity"]}/>
                        </p>
                        <p><span className="negrita-raza">Altura:</span> {pulgadasACm(raza.general.height)} cm</p>
                        <p><span className="negrita-raza">Peso:</span> {librasAKg(raza.general.weight)} kg</p>
                        <p><span
                            className="negrita-raza">Esperanza de vida:</span> {raza.general.lifespan} años</p>
                    </div>

                    <div className="seccion-raza">
                        <h3>Físico</h3>
                        <p><span className="negrita-raza">Tamaño:</span> <Puntuacion valor={raza["physical"]["size"]}/></p>
                        <p><span
                            className="negrita-raza">Longevidad:</span> <Puntuacion valor={raza["physical"]["lifespan"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Frecuencia de babeo:</span> <Puntuacion valor={raza["physical"]["droolingFrequency"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Estilo de pelaje:</span> {traducir(ESTILOS_PELO, raza.physical.coatStyle)}
                        </p>
                        <p><span
                            className="negrita-raza">Textura de pelaje:</span> {traducir(TEXTURAS_PELO, raza.physical.coatTexture)}
                        </p>
                        <p><span
                            className="negrita-raza">Largo de pelaje:</span> <Puntuacion valor={raza["physical"]["coatLength"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Doble capa:</span> {raza["physical"]["doubleCoat"] ? 'Sí' : 'No'}
                        </p>
                    </div>

                    <div className="seccion-raza">
                        <h3>Comportamiento</h3>
                        <p><span
                            className="negrita-raza">Afecto familiar:</span> <Puntuacion valor={raza["behavior"]["familyAffection"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Amigable con los niños:</span> <Puntuacion valor={raza["behavior"]["childFriendly"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Sociabilidad con otros perros:</span> <Puntuacion valor={raza["behavior"]["dogSociability"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Amigable con extraños:</span> <Puntuacion valor={raza["behavior"]["friendlinessToStrangers"]}/>
                        </p>
                        <p><span className="negrita-raza">Juguetón:</span> <Puntuacion valor={raza["behavior"]["playfulness"]}/></p>
                        <p><span
                            className="negrita-raza">Instintos protectores:</span> <Puntuacion valor={raza["behavior"]["protectiveInstincts"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Adaptabilidad:</span> <Puntuacion valor={raza["behavior"]["adaptability"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Frecuencia de ladrido:</span> <Puntuacion valor={raza["behavior"]["barkingFrequency"]}/>
                        </p>
                    </div>

                    <div className="seccion-raza">
                        <h3>Cuidados</h3>
                        <p><span
                            className="negrita-raza">Cantidad de muda:</span> <Puntuacion valor={raza["care"]["sheddingAmount"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Frecuencia de aseo:</span> <Puntuacion valor={raza["care"]["groomingFrequency"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Necesidades de ejercicio:</span> <Puntuacion valor={raza["care"]["exerciseNeeds"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Necesidades de estimulación mental:</span> <Puntuacion valor={raza["care"]["mentalStimulationNeeds"]}/>
                        </p>
                        <p><span
                            className="negrita-raza">Dificultad de entrenamiento:</span> <Puntuacion valor={raza["care"]["trainingDifficulty"]}/>
                        </p>
                    </div>
                </div>
            </div>
            <div id='area3'>
                <Galeria imagenes={imagenes}/>
            </div>
        </>
    )
}
