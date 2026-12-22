
import { useState } from "react";
import { products } from "../data/products";
import { MessageCircle } from "lucide-react";

const number = "5519996231898"; // Confirmar com a loja.

export default function Products() {
  const [brand, setBrand] = useState("Todos");

  const brands = ["Todos", "Apple", "Samsung", "Motorola", "Acessórios"];

  const filtered = products.filter((product) =>
    brand === "Todos" || product.brand === brand
  );

  function contact(product) {
    const message = encodeURIComponent(
      `Olá! Gostaria de consultar a disponibilidade do ${product.name}.`
    );

    window.open(
      `https://wa.me/${number}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section className="section page-section">
      <div className="container">
        <span className="eyebrow">CATÁLOGO</span>
        <h1 className="page-title">Nossos produtos</h1>
        <p className="page-description">
          Explore nosso catálogo e consulte disponibilidade pelo WhatsApp.
        </p>

        <div className="filters">
          {brands.map((item) => (
            <button
              key={item}
              className={brand === item ? "filter active" : "filter"}
              onClick={() => setBrand(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filtered.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span>{product.brand}</span>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <strong>
                  {product.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL"
                  })}
                </strong>

                <button
                  className="button primary full"
                  onClick={() => contact(product)}
                >
                  <MessageCircle size={17} />
                  Consultar produto
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="demo-notice">
          Catálogo demonstrativo. Produtos, preços e disponibilidade
          ainda não foram confirmados pela loja.
        </p>
      </div>
    </section>
  );
}
