import React  from "react";
import styles from "./IconeMenuLateral.module.scss";
import { LuSlidersHorizontal, LuX } from "react-icons/lu";

export default function IconeMenuLateral({ alterarEstadoMenu, menuAberto }) {

    const btnMenuLateral = `${styles.btnMenuLateral} ${menuAberto ? styles.btnMenuLateralFechado : ''}`

    return (
        <>
            <button className={btnMenuLateral} onClick={alterarEstadoMenu}>
               { menuAberto ? <LuX /> : <LuSlidersHorizontal /> }
            </button>
        </>
    )
}