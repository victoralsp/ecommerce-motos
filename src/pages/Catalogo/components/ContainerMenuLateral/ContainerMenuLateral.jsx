import React, { useRef, useEffect } from "react";
import styles from "./ContainerMenuLateral.module.scss";
import BuscarLocalizacao from "../BuscarLocalizacao/BuscarLocalizacao";
import IconeMenuLateral from "../IconeMenuLateral/IconeMenuLateral";
import OpcaoNovaOuUsada from "../OpcaoNovaOuUsada/OpcaoNovaOuUsada";
import FiltrarMinimoMaximo from "../FiltrarMinimoMaximo/FiltrarMinimoMaximo";
import FiltrarPorMarcas from "../FiltrarPorMarcas/FiltrarPorMarcas";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function ContainerMenuLateral({ menuAberto, setMenuAberto, alternarMenu, dadosProdutos, setFiltroNovas, setFiltroUsadas }) {
    const containerRef = useRef();
    const tl = useRef();

    useGSAP(() => {
        let mm = gsap.matchMedia();

        // Desktop: Expandir a largura (Push content)
        mm.add("(min-width: 1025px)", () => {
            tl.current = gsap.timeline({ paused: true })
                .to(`.${styles.drawerContent}`, {
                    width: "350px", // Largura maior com margem interna
                    paddingRight: "2em",
                    autoAlpha: 1, 
                    duration: 0.9,
                    ease: "power3.inOut"
                })
                .fromTo(`.${styles.animItem}`, 
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" },
                    "-=0.4"
                );
        });

        // Mobile / Tablet: Sidebar Drawer cobrindo a tela (Slide In)
        mm.add("(max-width: 1024px)", () => {
            tl.current = gsap.timeline({ paused: true })
                .to(`.${styles.drawerContent}`, {
                    x: "0%", // Desliza pra dentro da tela
                    duration: 0.9,
                    ease: "power3.inOut"
                })
                .fromTo(`.${styles.animItem}`, 
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" },
                    "-=0.4"
                );
        });

        return () => mm.revert();
    }, { scope: containerRef });

    useEffect(() => {
        if (tl.current) {
            if (menuAberto) {
                tl.current.play();
            } else {
                tl.current.reverse();
            }
        }
    }, [menuAberto]);

    return (
        <article className={styles.containerMenuLateralWrapper} ref={containerRef}>
            
            {/* Overlay Escuro para Mobile (Oculto no Desktop) */}
            <div 
                className={`${styles.mobileOverlay} ${menuAberto ? styles.mobileOverlayOpen : ''}`} 
                onClick={alternarMenu}
            ></div>

            {/* Ícone fixo visível apenas no Desktop quando fechado */}
            <div className={`${styles.toggleIconeOuter} ${menuAberto ? styles.hiddenOuter : ''}`}>
                <IconeMenuLateral 
                    alterarEstadoMenu={alternarMenu}
                    menuAberto={menuAberto}
                    setMenuAberto={setMenuAberto}
                />
            </div>

            <div className={`${styles.drawerContent} ${menuAberto ? styles.drawerContentOpen : ''}`}>
                <div className={styles.headerDrawerDesktopMobile}>
                    <h3 className={styles.animItem}>Filtros</h3>
                    <div className={styles.iconeToggleWrapper}>
                        <IconeMenuLateral 
                            alterarEstadoMenu={alternarMenu}
                            menuAberto={menuAberto}
                            setMenuAberto={setMenuAberto}
                        />
                    </div>
                </div>

                <div className={styles.filtrosWrapper}>
                    <div className={styles.animItem}>
                        <BuscarLocalizacao/>
                    </div>
                    <div className={styles.animItem}>
                        <OpcaoNovaOuUsada
                            dadosProdutos={dadosProdutos}
                            setFiltroNovas={setFiltroNovas}
                            setFiltroUsadas={setFiltroUsadas}
                        />
                    </div>
                    <div className={styles.animItem}>
                        <FiltrarMinimoMaximo
                            funcaoSubtitulo='Preço' 
                            nomeIntervaloMinimo='Preço mínimo' 
                            nomeIntervaloMaximo='Preço máximo'
                        />
                    </div>
                    <div className={styles.animItem}>
                        <FiltrarPorMarcas/>
                    </div>
                    <div className={styles.animItem}>
                        <FiltrarMinimoMaximo
                            funcaoSubtitulo='Ano' 
                            nomeIntervaloMinimo='Ano mínimo' 
                            nomeIntervaloMaximo='Ano máximo'
                        />
                    </div>
                </div>
            </div>
        </article>
    )
}