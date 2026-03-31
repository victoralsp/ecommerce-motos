import React, { useRef, useEffect } from 'react';
import styles from './NavMenu.module.scss';
import { CgClose } from 'react-icons/cg';
import { BsArrowRight } from 'react-icons/bs';
import { FiInstagram, FiFacebook, FiLinkedin } from 'react-icons/fi';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export default function NavMenu({ isOpen, onToggleMenu }) {
  const menuRef = useRef(null);
  const tl = useRef();

  useGSAP(() => {
    // Definimos a timeline pausada
    tl.current = gsap.timeline({ paused: true })
      // Translada o menu em si para a tela 
      .to(`.${styles.NavBarDrawer}`, {
        x: '0%', 
        duration: 0.9,
        ease: 'power3.inOut'
      })
      // Anima cada item do menu surgindo de baixo pra cima
      .fromTo(`.${styles.menuItem}`, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: 'power3.out' 
        }, 
        "-=0.3"
      )
      // Anima os ícones sociais aparecendo
      .fromTo(`.${styles.socialIcons} a`, 
        { opacity: 0, y: 15 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.5, 
          stagger: 0.1, 
          ease: 'power2.out' 
        }, 
        "-=0.2"
      );
      
  }, { scope: menuRef });

  useEffect(() => {
    if (tl.current) {
        if (isOpen) {
            tl.current.play();
        } else {
            tl.current.reverse();
        }
    }
  }, [isOpen]);

  return (
    <div className={`${styles.navMenuContainer} ${isOpen ? styles.containerOpen : ''}`} ref={menuRef}>
      {/* Overlay que escurece o fundo ao abrir o menu */}
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`} 
        onClick={onToggleMenu}
      ></div>
      
      <nav className={styles.NavBarDrawer}>
        <div className={styles.drawerHeader}>
          <button className={styles.contactBtn}>Contact</button>
          <button className={styles.closeBtn} onClick={onToggleMenu} aria-label="Fechar menu">
            <CgClose />
          </button>
        </div>

        <ul className={styles.menuLinks}>
          <li className={styles.menuItem}>
            <a href="#">
              <span>Ofertas</span>
              <span className={styles.iconCircle}><BsArrowRight className={styles.arrowIcon} /></span>
            </a>
          </li>
          <li className={styles.menuItem}>
            <a href="#">
              <span>Test Ride</span>
              <span className={styles.iconCircle}><BsArrowRight className={styles.arrowIcon} /></span>
            </a>
          </li>
          <li className={styles.menuItem}>
            <a href="#">
              <span>Lojas</span>
              <span className={styles.iconCircle}><BsArrowRight className={styles.arrowIcon} /></span>
            </a>
          </li>
          <li className={styles.menuItem}>
            <a href="#">
              <span>Contatos</span>
              <span className={styles.iconCircle}><BsArrowRight className={styles.arrowIcon} /></span>
            </a>
          </li>
        </ul>

        <div className={styles.socialIcons}>
          <a href="#" aria-label="Facebook"><FiFacebook /></a>
          <a href="#" aria-label="Instagram"><FiInstagram /></a>
          <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
        </div>
      </nav>
    </div>
  );
}