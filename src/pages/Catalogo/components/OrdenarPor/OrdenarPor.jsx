import { React, useState, useMemo } from "react";
import styles from "./OrdenarPor.module.scss";
import { PiSlidersHorizontalFill } from "react-icons/pi";
import DadosDosProdutos from '../../../../data/produtos.json'


export default function OrdenarPor ( {ordenarPor, opcaoSelecionada} ) {

    return(
        <div className={styles.containerOrdenarPor}>
            <PiSlidersHorizontalFill className={styles.iconeOrdenarPor} />
            <label>
                Ordenar por:
                    <select 
                    name="ordenarPorSelect"
                    value={opcaoSelecionada}
                    onChange={(e) => ordenarPor(e.target.value)}
                    >
                        <option value="maisRelevantes">Mais relevantes</option>
                        <option value="menorPreco">Menor preço</option>
                        <option value="maiorPreco">Maior preço</option>
                        <option value="maisRecentes">Mais recentes</option>
                    </select>
            </label>
        </div>
    )
}