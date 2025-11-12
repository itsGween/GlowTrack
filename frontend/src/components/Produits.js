import React, { Component } from "react";
import "./Produits.css";

export default class Produits extends Component {
  constructor(props) {
    super(props);

    this.state = {
      activeItem: this.props.activeItem,
    };
  }

  handleChange = (e) => {
    let { name, value } = e.target;
    const activeItem = { ...this.state.activeItem, [name]: value };

    this.setState({ activeItem });
  };

  render() {
    const { toggle, onSave } = this.props;

    const isEditing = !!this.state.activeItem.id;

    return (
      <div className="modal-overlay">
        <div className="modal-card">
          <h2>{isEditing ? "Modifier un produit" : "Ajouter un produit"}</h2>

          <form>
            <label>Nom</label>
            <input
              type="text"
              name="nom"
              value={this.state.activeItem.nom}
              onChange={this.handleChange}
            />

            <label>Description</label>
            <input
              type="text"
              name="description"
              value={this.state.activeItem.description}
              onChange={this.handleChange}
            />

            <label>Type de produit</label>
            <input
              type="text"
              name="type_produit"
              value={this.state.activeItem.type_produit}
              onChange={this.handleChange}
            />

            <label>Quantité</label>
            <input
              type="number"
              name="quantite"
              value={this.state.activeItem.quantite}
              onChange={this.handleChange}
            />

            <label>Seuil minimum</label>
            <input
              type="number"
              name="seuil_minimum"
              value={this.state.activeItem.seuil_minimum}
              onChange={this.handleChange}
            />

            <div className="modal-actions">
              <button type="button" className="btn-cancel" onClick={toggle}>
                Annuler
              </button>

              <button
                type="button"
                className="btn-save"
                onClick={() => onSave(this.state.activeItem)}
              >
                Sauvegarder
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }
}
