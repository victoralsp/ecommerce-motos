import React, { useState } from "react";
import styles from "./OpcaoNovaOuUsada.module.scss";

export default function OpcaoNovaOuUsada({
  dadosProdutos,
  setFiltroNovas,
  setFiltroUsadas
}) {

    console.log(dadosProdutos) 
  const [novas, setNovas] = useState(false);
  const [usadas, setUsadas] = useState(false);

  function toggleNovas() {
    const novoValor = !novas;
    setNovas(novoValor);
    setFiltroNovas(novoValor);
  }

  function toggleUsadas() {
    const novoValor = !usadas;
    setUsadas(novoValor);
    setFiltroUsadas(novoValor);
  }

  return (
    <section className={styles.opcaoNovaOuUsada}>
      <h3>Nova/Usada</h3>

      <div className={styles.checkboxGroup}>
        <label className={styles.customCheckbox}>
          Novas
          <input
            type="checkbox"
            checked={novas}
            onChange={toggleNovas}
          />
          <span className={styles.checkmark}></span>
        </label>

        <label className={styles.customCheckbox}>
          Usadas
          <input
            type="checkbox"
            checked={usadas}
            onChange={toggleUsadas}
          />
          <span className={styles.checkmark}></span>
        </label>
      </div>
    </section>
  );
}
