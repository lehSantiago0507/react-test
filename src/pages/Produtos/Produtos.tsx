import './Produtos.css';
import banner from "../../assets/img/Pagina-quarto/Quadro ft.png";
import espelho from "../../assets/img/Pagina-quarto/Espelho Orgânico ft.png";
import guardaroupa from "../../assets/img/Pagina-quarto/Guarda Roupa.png";
import mesa from "../../assets/img/Pagina-quarto/Mesa de Cabeceira.png";
import penteadeira from "../../assets/img/Pagina-quarto/Penteadeira ft.png";
import prateleiras from "../../assets/img/Pagina-quarto/Prateleiras.png";
import quadro from "../../assets/img/Pagina-quarto/Quadro ft.png";
import tapete from "../../assets/img/Pagina-quarto/Tapete Ft.png";
import pingente from "../../assets/img/Pagina-quarto/Pingente De Candelabro.png";



export default function Produtos() {

return(
   <main>
        <section className="banner">              
        <div id="carouselExampleAutoplaying" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
                <div className="carousel-item active">
                    <img src="../assets/img/sala inicio (2).png" className="d-block w-100" alt="..."/>
                </div>

                <div className="carousel-item">
                    <img src="../assets/img/banheiro-ft.png" className="d-block w-100" alt="..."/>
                </div>
                <div className="carousel-item">
                    <img src="../assets/img/quarto-infant ft.png" className="d-block w-100" alt="..." />
                </div>
                
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
        </section>

        
        
        <section className="container"> 
            <section className="cards">
                
                <div className="linha1">
                    <div className="quarto">
                        <img src="../assets/img/tentativa/Quarto (1).png" alt=""/>
                    </div>
                    <div className="quarto-inf">
                        <img src="../assets/img/tentativa/Group 4.png" alt=""/>
                        
                    </div>
                </div>
                
                <div className="linha2">
                    <div className="banheiro">
                        <img src="../assets/img/tentativa/Banheiro (1).png" alt=""/>
                        
                    </div>
                    <div className="cozinha">
                        <img src="../assets/img/tentativa/Cozinha (1).png" alt=""/>
                    </div>
                    <div className="sala">
                        <img src="../assets/img/tentativa/Sala de estar.png" alt=""/>
                        
                    </div>
                    
                </div>
                
                <div className="linha3">
                    <div className="area">
                        <img src="../assets/img/tentativa/Área Externa.png" alt=""/>
                        
                    </div>
                    <div className="escrit">
                        <img src="../assets/img/tentativa/Escritório.png" alt=""/>
                        
                    </div>
                    
                </div>
                
                
            </section>
            
        </section>
        <a className="whatsapp" href="https://wa.me/5511940028922?text=Olá%21%20Gostaria%20de%20saber%20mais%20sobre%20o%20produto">
            <img src="../assets/img/what.png" alt="icone do whatsapp"/>
        </a>
    </main>

)
}