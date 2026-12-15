import audit1Img from "../assets/images/audit_tablet_1.webp";
import audit2Img from "../assets/images/audit_tablet_2.webp";
import audit3Img from "../assets/images/audit_tablet_3.webp";
import audit4Img from "../assets/images/audit_tablet_4.webp";
import axelormcpActiviteSankeyImg from "../assets/images/axelor_mcp_activite_sankey.webp";
import axelormcpArchitectureImg from "../assets/images/axelor_mcp_architecture.webp";
import axelormcpCaParEquipeImg from "../assets/images/axelor_mcp_ca_par_equipe.webp";
import axelormcpProfilClientsImg from "../assets/images/axelor_mcp_profil_clients.webp";
import blacksygnus1Img from "../assets/images/blacksygnus_1.webp";
import blacksygnus2Img from "../assets/images/blacksygnus_2.png";
import blacksygnus3Img from "../assets/images/blacksygnus_3.png";
import blacksygnus4Img from "../assets/images/blacksygnus_4.png";
import effitech1Img from "../assets/images/effitech1.webp";
import effitech2Img from "../assets/images/effitech2.webp";
import effitech3Img from "../assets/images/effitech3.webp";
import effitechmobile1Img from "../assets/images/effitechmobile1.webp";
import effitechmobile2Img from "../assets/images/effitechmobile2.webp";
import effitechmobile3Img from "../assets/images/effitechmobile3.webp";
import effitechmobile4Img from "../assets/images/effitechmobile4.webp";
import et2i1Img from "../assets/images/et2i_1.webp";
import et2i2Img from "../assets/images/et2i_2.png";
import ficheqs1Img from "../assets/images/ficheqs1.webp";
import ficheqs2Img from "../assets/images/ficheqs2.webp";
import ficheqs3Img from "../assets/images/ficheqs3.webp";
import ficheqs4Img from "../assets/images/ficheqs4.webp";
import guardius1Img from "../assets/images/guardius_1.webp";
import guardiusDashboardImg from "../assets/images/guardius_dashboard.webp";
import guardiusMobileConfirmImg from "../assets/images/guardius_mobile_confirm.webp";
import guardiusMobileFormImg from "../assets/images/guardius_mobile_form.webp";
import guardiusMobileLoginImg from "../assets/images/guardius_mobile_login.webp";
import guardiusMobileSitesImg from "../assets/images/guardius_mobile_sites.webp";
import guardiusReportImg from "../assets/images/guardius_report.webp";
import homelabOpsDashboardImg from "../assets/images/homelab_ops_dashboard.webp";
import homelabOpsArchitectureEnImg from "../assets/images/homelab_ops_architecture_en.webp";
import homelabOpsArchitectureFrImg from "../assets/images/homelab_ops_architecture_fr.webp";
import homelabOpsGlitchtipImg from "../assets/images/homelab_ops_glitchtip.webp";
import homelabOpsOrcaChatImg from "../assets/images/homelab_ops_orca_chat.webp";
import homelabOpsOrcaSessionsImg from "../assets/images/homelab_ops_orca_sessions.webp";
import homelabOpsTelegramModelImg from "../assets/images/homelab_ops_telegram_model.webp";
import homelabOpsTelegramRestartImg from "../assets/images/homelab_ops_telegram_restart.webp";
import obsidianBudgetDashboardDarkImg from "../assets/images/obsidian_budget_dashboard_dark.webp";
import obsidianBudgetExpenseBreakdownImg from "../assets/images/obsidian_budget_expense_breakdown.webp";
import obsidianBudgetInvestmentsImg from "../assets/images/obsidian_budget_investments.webp";
import obsidianBudgetSourceSplitImg from "../assets/images/obsidian_budget_source_split.webp";
import type { Language } from "../i18n";

// Les libellés affichés vivent dans src/locales/*.json (clés status.*, tags.*, link.*, projects.<id>.*).
export type ProjectStatus = "live" | "wip" | "progress" | "opensource";

// Une image commune à toutes les langues, ou une image par langue (ex : schéma avec du texte traduit).
export type ScreenshotSrc = string | Record<Language, string>;

export type ScreenshotRow = {
    variant: "desktop" | "tablet" | "mobile";
    // altKey → projects.<id>.screenshots.<altKey>
    screenshots: { src: ScreenshotSrc; altKey: string; width: number; height: number }[];
};

export type Project = {
    id: string;
    name: string;
    statuses: ProjectStatus[];
    tags: string[];
    link?: { href: string; label: "github" | "view" };
    screenshotRows: ScreenshotRow[];
};

export const projects: Project[] = [
    {
        id: "homelab-ops-agent",
        name: "Homelab Ops Agent",
        statuses: ["wip", "opensource"],
        tags: ["aiAgent", "mcpServer", "localLlm", "selfHosted"],
        link: { href: "https://github.com/JulienLach/homelab-ops-agent", label: "github" },
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: homelabOpsDashboardImg,
                        altKey: "dashboard",
                        width: 2400,
                        height: 1500,
                    },
                    {
                        src: homelabOpsGlitchtipImg,
                        altKey: "glitchtip",
                        width: 2400,
                        height: 1081,
                    },
                    {
                        src: { fr: homelabOpsArchitectureFrImg, en: homelabOpsArchitectureEnImg },
                        altKey: "architecture",
                        width: 2400,
                        height: 1350,
                    },
                ],
            },
            {
                variant: "mobile",
                screenshots: [
                    {
                        src: homelabOpsTelegramModelImg,
                        altKey: "telegramModel",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: homelabOpsTelegramRestartImg,
                        altKey: "telegramRestart",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: homelabOpsOrcaSessionsImg,
                        altKey: "orcaSessions",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: homelabOpsOrcaChatImg,
                        altKey: "orcaChat",
                        width: 700,
                        height: 1379,
                    },
                ],
            },
        ],
    },
    {
        id: "guardius",
        name: "Guardius",
        statuses: ["progress", "wip"],
        tags: ["saas", "hseReporting", "qrCode", "pwa", "mcpServer"],
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: guardius1Img,
                        altKey: "home",
                        width: 2400,
                        height: 1350,
                    },
                    {
                        src: guardiusDashboardImg,
                        altKey: "dashboard",
                        width: 2528,
                        height: 1300,
                    },
                    {
                        src: guardiusReportImg,
                        altKey: "report",
                        width: 2523,
                        height: 1304,
                    },
                ],
            },
            {
                variant: "mobile",
                screenshots: [
                    {
                        src: guardiusMobileLoginImg,
                        altKey: "mobileLogin",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: guardiusMobileSitesImg,
                        altKey: "mobileSites",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: guardiusMobileFormImg,
                        altKey: "mobileForm",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: guardiusMobileConfirmImg,
                        altKey: "mobileConfirm",
                        width: 700,
                        height: 1379,
                    },
                ],
            },
        ],
    },
    {
        id: "axelor-mcp",
        name: "Axelor MCP",
        statuses: ["wip", "opensource"],
        tags: ["mcpServer", "erp", "dashboard", "automation"],
        link: { href: "https://github.com/JulienLach/axelor-mcp", label: "github" },
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: axelormcpArchitectureImg,
                        altKey: "architecture",
                        width: 2184,
                        height: 2448,
                    },
                    {
                        src: axelormcpActiviteSankeyImg,
                        altKey: "activitySankey",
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
                        altKey: "customerProfile",
                        width: 1600,
                        height: 900,
                    },
                    {
                        src: axelormcpCaParEquipeImg,
                        altKey: "revenueByTeam",
                        width: 1600,
                        height: 900,
                    },
                ],
            },
        ],
    },
    {
        id: "blacksygnus",
        name: "BlackSygnus",
        statuses: ["live"],
        tags: ["riskAnalysis", "saas", "mcpServer"],
        link: { href: "https://blacksygnus.com", label: "view" },
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: blacksygnus1Img,
                        altKey: "home",
                        width: 2400,
                        height: 1350,
                    },
                    {
                        src: blacksygnus2Img,
                        altKey: "dashboard",
                        width: 1200,
                        height: 650,
                    },
                ],
            },
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: blacksygnus3Img,
                        altKey: "riskList",
                        width: 2528,
                        height: 1306,
                    },
                    {
                        src: blacksygnus4Img,
                        altKey: "riskForm",
                        width: 2528,
                        height: 1306,
                    },
                ],
            },
        ],
    },
    {
        id: "obsidian-budget",
        name: "Obsidian Budget",
        statuses: ["wip", "opensource"],
        tags: ["obsidianPlugin", "personalFinance", "dashboard", "typescript"],
        link: { href: "https://community.obsidian.md/plugins/budget", label: "view" },
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: obsidianBudgetDashboardDarkImg,
                        altKey: "dashboardDark",
                        width: 2400,
                        height: 1725,
                    },
                    {
                        src: obsidianBudgetSourceSplitImg,
                        altKey: "sourceSplit",
                        width: 2400,
                        height: 1725,
                    },
                ],
            },
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: obsidianBudgetInvestmentsImg,
                        altKey: "investments",
                        width: 2400,
                        height: 908,
                    },
                    {
                        src: obsidianBudgetExpenseBreakdownImg,
                        altKey: "expenseBreakdown",
                        width: 2400,
                        height: 1073,
                    },
                ],
            },
        ],
    },
    {
        id: "audit",
        name: "Audit",
        statuses: ["live"],
        tags: ["react", "nodejs", "postgresql", "pwa"],
        screenshotRows: [
            {
                variant: "tablet",
                screenshots: [
                    {
                        src: audit1Img,
                        altKey: "home",
                        width: 1536,
                        height: 2048,
                    },
                    {
                        src: audit2Img,
                        altKey: "checklist",
                        width: 1536,
                        height: 2048,
                    },
                    {
                        src: audit3Img,
                        altKey: "validatedList",
                        width: 1536,
                        height: 2048,
                    },
                    {
                        src: audit4Img,
                        altKey: "report",
                        width: 1536,
                        height: 2048,
                    },
                ],
            },
        ],
    },
    {
        id: "et2i",
        name: "ET2i",
        statuses: ["live"],
        tags: ["erpIntegration", "customerPortal"],
        link: { href: "https://et2i.net/", label: "view" },
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: et2i1Img,
                        altKey: "home",
                        width: 2400,
                        height: 1350,
                    },
                    {
                        src: et2i2Img,
                        altKey: "estimator",
                        width: 1200,
                        height: 650,
                    },
                ],
            },
        ],
    },
    {
        id: "ficheqs",
        name: "FicheQS",
        statuses: ["wip"],
        tags: ["react", "nodejs", "postgresql", "pwa"],
        screenshotRows: [
            {
                variant: "mobile",
                screenshots: [
                    {
                        src: ficheqs1Img,
                        altKey: "home",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: ficheqs4Img,
                        altKey: "validatedList",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: ficheqs3Img,
                        altKey: "validatedForm",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: ficheqs2Img,
                        altKey: "menu",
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
        statuses: ["wip"],
        tags: ["react", "nodejs", "postgresql", "docker"],
        screenshotRows: [
            {
                variant: "desktop",
                screenshots: [
                    {
                        src: effitech1Img,
                        altKey: "calendar",
                        width: 1200,
                        height: 646,
                    },
                    {
                        src: effitech2Img,
                        altKey: "interventionDetail",
                        width: 1200,
                        height: 647,
                    },
                    {
                        src: effitech3Img,
                        altKey: "employees",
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
                        altKey: "mobileAppointments",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: effitechmobile1Img,
                        altKey: "mobileCalendar",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: effitechmobile3Img,
                        altKey: "mobileAppointmentDetail",
                        width: 700,
                        height: 1379,
                    },
                    {
                        src: effitechmobile2Img,
                        altKey: "mobileReport",
                        width: 700,
                        height: 1379,
                    },
                ],
            },
        ],
    },
];
