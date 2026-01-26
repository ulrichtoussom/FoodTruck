

import '../styleComponent/Feature.css'




export default function Feature() {




    return (
       
      <section className="features center-contain">
        <div className="feature">
          <span className="icon">🚀</span>
          <h3>Livraison rapide</h3>
          <p>Vos plats livrés en moins de 30 minutes</p>
        </div>
        <div className="feature">
          <span className="icon">🌱</span>
          <h3>Produits frais</h3>
          <p>Ingrédients de qualité, sélectionnés avec soin</p>
        </div>
        <div className="feature">
          <span className="icon">❤️</span>
          <h3>Fait avec amour</h3>
          <p>Des recettes maison préparées par nos chefs</p>
        </div>
      </section>
    )
}