import React, { Component } from "react";
import axios from "./axiosConfig";
import Produits from "./components/Produits";
import "./App.css";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

class App extends Component {
  state = {
    produits: [],
    modal: false,
    currentView: "home",
    activeItem: {
      nom: "",
      description: "",
      type_produit: "",
      quantite: 0,
      seuil_minimum: 0,
    },
  };

  componentDidMount() {
    this.refreshList();
  }

  refreshList = () => {
    axios
      .get("/api/produits/")
      .then((res) => this.setState({ produits: res.data }))
      .catch((err) => console.log(err));
  };

  toggle = () => {
    this.setState({ modal: !this.state.modal });
  };

  handleSubmit = (item) => {
    this.toggle();

    if (item.id) {
      axios
        .put(`/api/produits/${item.id}/`, item)
        .then(() => this.refreshList());
      return;
    }

    axios.post("/api/produits/", item).then(() => this.refreshList());
  };

  handleDelete = (item) => {
    axios.delete(`/api/produits/${item.id}/`).then(() => this.refreshList());
  };

  createItem = () => {
    const item = {
      nom: "",
      description: "",
      type_produit: "",
      quantite: 0,
      seuil_minimum: 0,
    };
    this.setState({ activeItem: item, modal: !this.state.modal });
  };

  editItem = (item) => {
    this.setState({ activeItem: item, modal: !this.state.modal });
  };

  produitsARacheter = () => {
    return this.state.produits.filter((p) => p.quantite < p.seuil_minimum);
  };

  renderProduits = (liste) => {
    return liste.map((item) => (
      <li
        key={item.id}
        className={`product-card ${
          item.quantite < item.seuil_minimum ? "low-stock" : ""
        }`}
      >
        <div className="details">
          <h5 className="nom">{item.nom}</h5>
          <p className="desc">{item.description}</p>
          <p className="type">{item.type_produit}</p>
        </div>

        <div className="infos">
          <p>
            Stock : <strong>{item.quantite}</strong>
          </p>
          <p>
            Seuil : <strong>{item.seuil_minimum}</strong>
          </p>
        </div>

        <div className="actions">
          <button className="btn-edit" onClick={() => this.editItem(item)}>
            <FiEdit2 />
          </button>
          <button
            className="btn-delete"
            onClick={() => this.handleDelete(item)}
          >
            <FiTrash2 />
          </button>
        </div>
      </li>
    ));
  };

  renderContent = () => {
    const produitsARacheter = this.produitsARacheter();

    if (this.state.currentView === "home") {
      return (
        <>
          <section className="section">
            <h3>Tous les produits</h3>
            <ul className="product-list">
              {this.renderProduits(this.state.produits)}
            </ul>
          </section>

          <section className="section">
            <h3>Liste d’achats</h3>
            {produitsARacheter.length > 0 ? (
              <ul className="product-list">
                {this.renderProduits(produitsARacheter)}
              </ul>
            ) : (
              <p className="no-stock">Aucun produit à racheter</p>
            )}
          </section>
        </>
      );
    }

    if (this.state.currentView === "produits") {
      return (
        <section className="section">
          <h3>Tous les produits</h3>
          <ul className="product-list">
            {this.renderProduits(this.state.produits)}
          </ul>
        </section>
      );
    }

    if (this.state.currentView === "achats") {
      return (
        <section className="section">
          <h3>Liste d’achats (stock bas)</h3>
          {produitsARacheter.length > 0 ? (
            <ul className="product-list">
              {this.renderProduits(produitsARacheter)}
            </ul>
          ) : (
            <p className="no-stock">Aucun produit à racheter </p>
          )}
        </section>
      );
    }

    return null;
  };

  render() {
    return (
      <div className="app-container">
        <aside className="sidebar">
          <h2 className="logo">GlowTrack</h2>
          <nav>
            <a
              href="#"
              className={this.state.currentView === "home" ? "active" : ""}
              onClick={() => this.setState({ currentView: "home" })}
            >
              Accueil
            </a>

            <a
              href="#"
              className={this.state.currentView === "produits" ? "active" : ""}
              onClick={() => this.setState({ currentView: "produits" })}
            >
              Produits
            </a>

            <a
              href="#"
              className={this.state.currentView === "achats" ? "active" : ""}
              onClick={() => this.setState({ currentView: "achats" })}
            >
              Liste d’achats
            </a>
          </nav>
        </aside>

        <main className="content">
          <header className="header">
            <h1>Gestion d’inventaire</h1>

            {this.state.currentView !== "achats" && (
              <button className="add-btn" onClick={this.createItem}>
                Ajouter un produit
              </button>
            )}
          </header>

          {this.renderContent()}

          {this.state.modal ? (
            <Produits
              activeItem={this.state.activeItem}
              toggle={this.toggle}
              onSave={this.handleSubmit}
            />
          ) : null}
        </main>
      </div>
    );
  }
}

export default App;
