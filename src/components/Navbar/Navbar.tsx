"use client";
import { usePathname } from "next/navigation";

import type { ComponentType, SVGProps } from "react";
import styles from "@/components/Navbar/Navbar.module.css";
import UserIcon from "@/components/Icons/UserIcon";
import ProjectsIcon from "@/components/Icons/ProjectsIcon";
import SkillsIcon from "@/components/Icons/SkillsIcon";
import ContactIcon from "@/components/Icons/ContactIcon";
import HomeIcon from "@/components/Icons/HomeIcon";
import Logo from "@/components/Logo/Logo";

type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: HomeIcon},
  { label: "Sobre Mim", href: "/sobre", icon: UserIcon },
  { label: "Projeto", href: "/projeto", icon: ProjectsIcon},
  { label: "Habilidade", href: "/habilidade", icon: SkillsIcon},
  { label: "Contato", href: "/contato", icon: ContactIcon},
  // os outros três entram aqui quando você criar os ícones deles
];

export default function Navbar() {
  const pathname = usePathname();
  return (

    <nav className={styles.nav} aria-label="Navegação principal">
      <Logo />
      <ul className={styles.ul}>
        {navItems.map((item) => {
          const Icone = item.icon;
          return (
            <li key={item.href}>
              <a href={item.href} className={pathname === item.href ? `${styles.link} ${styles.ativo}` : styles.link}>
                <Icone className={styles.lucide} />
                <span className={styles.span}>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}   