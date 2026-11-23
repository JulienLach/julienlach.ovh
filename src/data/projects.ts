import axelormcpActiviteSankeyImg from "../assets/images/axelor_mcp_activite_sankey.webp";
import axelormcpArchitectureImg from "../assets/images/axelor_mcp_architecture.webp";
import axelormcpCaParEquipeImg from "../assets/images/axelor_mcp_ca_par_equipe.webp";
import axelormcpProfilClientsImg from "../assets/images/axelor_mcp_profil_clients.webp";
import effitech1Img from "../assets/images/effitech1.webp";
import effitech2Img from "../assets/images/effitech2.webp";
import effitech3Img from "../assets/images/effitech3.webp";
import effitechmobile1Img from "../assets/images/effitechmobile1.webp";
import effitechmobile2Img from "../assets/images/effitechmobile2.webp";
import effitechmobile3Img from "../assets/images/effitechmobile3.webp";
import effitechmobile4Img from "../assets/images/effitechmobile4.webp";
import ficheqs1Img from "../assets/images/ficheqs1.webp";
import ficheqs2Img from "../assets/images/ficheqs2.webp";
import ficheqs3Img from "../assets/images/ficheqs3.webp";
import ficheqs4Img from "../assets/images/ficheqs4.webp";

export type ProjectStatus = {
    label: string;
    type: "live" | "wip" | "opensource";
};

export type ScreenshotRow = {
    variant: "desktop" | "tablet" | "mobile";
    screenshots: { src: string; alt: string; width: number; height: number }[];
};

export type Project = {
    id: string;
    name: string;
    statuses: ProjectStatus[];
    description: string;
    tags: string[];
    link?: { href: string; label: string };
    screenshotRows: ScreenshotRow[];
};

export const projects: Project[] = [
    {
        id: "axelor-mcp",
        name: "Axelor MCP",
        statuses: [
            { label: "Side project", type: "wip" },
            { label: "Open source", type: "opensource" },
        ],
        description:
            "Serveur MCP local pour interroger Axelor depuis Claude Desktop / Claude code CLI : partenaires, commandes, factures, feuilles de temps et générer des dashboards de suivis complets.",
        tags: ["Serveur MCP", "ERP", "Dashboard", "Automatisation"],
        link: { href: "https://github.com/JulienLach/axelor-mcp", label: "GitHub" },
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: axelormcpArchitectureImg,
                        alt: "Schéma d'architecture du serveur Axelor MCP : Claude Desktop lance le processus Node.js, qui appelle l'un des 33 outils validés par Zod via JSON-RPC sur stdio, lesquels interrogent l'API REST d'Axelor",
                        width: 2184,
                        height: 2448,
                    },
                    {
                        src: axelormcpActiviteSankeyImg,
                        alt: "Diagramme sankey généré par Claude via l'outil render_diagram : activité de la semaine répartie entre commandes confirmées et devis en attente, puis par client (données anonymisées)",
                        width: 1600,
                        height: 900,
                    },
                ],
            },
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: axelormcpProfilClientsImg,
                        alt: "Diagramme radar généré par Claude via l'outil render_diagram : profil des principaux clients selon leur part de l'activité, du commandé, du devisé et des documents (données anonymisées)",
                        width: 1600,
                        height: 900,
                    },
                    {
                        src: axelormcpCaParEquipeImg,
                        alt: "Treemap généré par Claude via l'outil render_diagram : CA facturé de l'année réparti par équipe (données anonymisées)",
                        width: 1600,
                        height: 900,
                    },
                ],
            },
        ],
    },
    {
        id: "ficheqs",
        name: "FicheQS",
        statuses: [{ label: "Side project", type: "wip" }],
        description:
            "PWA mobile-first pour numériser les fiches qualité et sécurité dans l'immobilier. Remplissage, validation et envoi en PDF par e-mail, sur le terrain.",
        tags: ["React", "Node.js", "PostgreSQL", "PWA"],
        screenshotRows: [
            {
                variant: "mobile",
                screenshots: [
                    {
                        src: ficheqs1Img,
                        alt: "Écran d'accueil de l'application mobile FichesQS avec les boutons pour créer ou consulter les fiches qualité et sécurité",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: ficheqs4Img,
                        alt: "Liste des fiches qualité et sécurité validées par logement dans l'application mobile FichesQS",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: ficheqs3Img,
                        alt: "Fiche qualité et sécurité validée dans FichesQS avec un bouton d'envoi par e-mail",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: ficheqs2Img,
                        alt: "Menu de navigation de l'application mobile FichesQS avec les options de compte et de déconnexion",
                        width: 700,
                        height: 1379,
                    },
                ],
            },
        ],
    },
    {
        id: "effitech",
        name: "EffiTech",
        statuses: [{ label: "Side project", type: "wip" }],
        description:
            "PWA de gestion d'interventions terrain : planning des techniciens, clients, employés et rapports signés avec documents techniques.",
        tags: ["React", "Node.js", "PostgreSQL", "Docker"],
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: effitech1Img,
                        alt: "Calendrier EffiTech listant les interventions planifiées avec les colonnes client, statut et technicien",
                        width: 1200,
                        height: 646,
                    },
                    {
                        src: effitech2Img,
                        alt: "Panneau de détail d'une intervention EffiTech avec les informations client, planning et travaux à réaliser",
                        width: 1200,
                        height: 647,
                    },
                    {
                        src: effitech3Img,
                        alt: "Annuaire des employés EffiTech présentant les techniciens et leurs coordonnées",
                        width: 1200,
                        height: 646,
                    },
                ],
            },
            {
                variant: "mobile",
                screenshots: [
                    {
                        src: effitechmobile4Img,
                        alt: "Liste mobile EffiTech des rendez-vous, codés par couleur selon le statut",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: effitechmobile1Img,
                        alt: "Calendrier mobile EffiTech avec les rendez-vous colorés de la journée d'un technicien",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: effitechmobile3Img,
                        alt: "Détail d'un rendez-vous mobile EffiTech avec client, adresse et description des travaux",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: effitechmobile2Img,
                        alt: "Rapport d'intervention mobile EffiTech avec signature du technicien et du client",
                        width: 700,
                        height: 1379,
                    },
                ],
            },
        ],
    },
];
