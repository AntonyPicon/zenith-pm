import * as React from "react"
import { LayersIcon } from "./icons/LayersIcon"
import { ZapIcon } from "./icons/ZapIcon"
import { CheckCircleIcon } from "./icons/CheckCircleIcon"
import { useWaitlistForm } from "../hooks/useWaitlistForm"

interface MyComponentProps {
    backgroundColor?: string
    ctaLabel?: string
    waitlistPlaceholder?: string
    primaryColor?: string
    accentColor?: string
}

type TaskItem = {
    title: string
    site: string
    chipBackground: string
    chipColor: string
}

export default function ZenithPMLanding(props: MyComponentProps) {
    const {
        backgroundColor = "#070D59",
        ctaLabel = "Únete a la lista de espera",
        waitlistPlaceholder = "Ingresa tu correo profesional",
        primaryColor = "#5893D4",
        accentColor = "#F7B633",
    } = props

    const {
        email,
        setEmail,
        formState,
        errorMessage,
        isFocused,
        setIsFocused,
        isHoveringCTA,
        setIsHoveringCTA,
        onSubmit,
        resetForm,
    } = useWaitlistForm()

    const [logoError, setLogoError] = React.useState(false)

    const columns = React.useMemo(
        () => [
            {
                title: "Por hacer",
                tasks: [
                    { title: "Revisión de planos eléctricos", site: "📍 Proyecto Alpha", chipBackground: "rgba(88, 147, 212, 0.18)", chipColor: "#E2E8F0" },
                    { title: "Aprobar cotización de hormigón", site: "📍 Torre Norte", chipBackground: "rgba(247, 182, 51, 0.2)", chipColor: "#FFFFFF" },
                    { title: "Checklist de seguridad semanal", site: "📍 Residencial Sur", chipBackground: "rgba(31, 60, 136, 0.75)", chipColor: "#E2E8F0" },
                ] as TaskItem[],
            },
            {
                title: "En Progreso",
                tasks: [
                    { title: "Seguimiento de defectos en fachada", site: "📍 Torre Norte", chipBackground: "rgba(88, 147, 212, 0.28)", chipColor: "#FFFFFF" },
                    { title: "Carga de avance de subcontratistas", site: "📍 Proyecto Alpha", chipBackground: "rgba(31, 60, 136, 0.75)", chipColor: "#E2E8F0" },
                    { title: "Validar cronograma actualizado", site: "📍 Residencial Sur", chipBackground: "rgba(247, 182, 51, 0.2)", chipColor: "#FFFFFF" },
                ] as TaskItem[],
            },
            {
                title: "Bloqueado",
                tasks: [
                    { title: "Permiso municipal pendiente", site: "📍 Residencial Sur", chipBackground: "rgba(88, 147, 212, 0.2)", chipColor: "#FFFFFF" },
                    { title: "Entrega de proveedor retrasada", site: "📍 Proyecto Alpha", chipBackground: "rgba(31, 60, 136, 0.75)", chipColor: "#E2E8F0" },
                ] as TaskItem[],
            },
        ],
        []
    )

    const benefits = React.useMemo(
        () => [
            {
                title: "Vista Multi-Proyecto",
                description: "Mira qué está pasando en todas tus obras en 5 segundos.",
                icon: <LayersIcon color={primaryColor} />,
            },
            {
                title: "Adiós a la fricción",
                description: "Diseñado para la velocidad. Sin menús ocultos ni cargas lentas.",
                icon: <ZapIcon color={primaryColor} />,
            },
            {
                title: "Action Plans Integrados",
                description: "Desde el defecto en campo hasta la resolución, en un solo flujo.",
                icon: <CheckCircleIcon color={primaryColor} />,
            },
        ],
        [primaryColor]
    )

    const currentYear = new Date().getFullYear()

    return (
        <main
            role="main"
            style={{
                position: "relative",
                width: "100%",
                minHeight: "100vh",
                background: backgroundColor,
                color: "#FFFFFF",
                fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                padding: "clamp(16px, 4vw, 24px)",
                boxSizing: "border-box",
            }}
        >
            <div style={{ maxWidth: 1120, margin: "0 auto", width: "100%" }}>
                {/* Header */}
                <header
                    role="banner"
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 56 }}
                >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {logoError ? (
                            <div
                                style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 9,
                                    background: primaryColor,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontWeight: 700,
                                    fontSize: 14,
                                    color: "#FFFFFF",
                                    flexShrink: 0,
                                }}
                                aria-hidden="true"
                            >
                                ZP
                            </div>
                        ) : (
                            <img
                                src="https://framerusercontent.com/images/sr0qdfA0N1us1qivFgZqX6hAnQ.jpg?width=800&height=800&kb=53"
                                alt="Zenith PM logo"
                                onError={() => setLogoError(true)}
                                style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 9,
                                    objectFit: "cover",
                                    border: `1px solid ${primaryColor}73`,
                                    boxShadow: `0 0 0 2px ${primaryColor}1F, 0 6px 14px rgba(0, 0, 0, 0.28)`,
                                    flexShrink: 0,
                                }}
                            />
                        )}
                        <span style={{ fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}>Zenith PM</span>
                    </div>
                    <button
                        type="button"
                        style={{
                            border: `1px solid ${primaryColor}`,
                            background: "#1F3C88",
                            color: "#E2E8F0",
                            padding: "8px 14px",
                            borderRadius: 10,
                            fontSize: 14,
                            fontWeight: 600,
                            cursor: "pointer",
                        }}
                        aria-label="Iniciar sesión en Zenith PM"
                    >
                        Acceso
                    </button>
                </header>

                {/* Hero */}
                <section aria-label="Presentación" style={{ textAlign: "center", marginBottom: 44 }}>
                    <div
                        role="status"
                        aria-label="Estado: Abriendo Beta Privada pronto"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            background: "#1F3C88",
                            color: primaryColor,
                            border: `1px solid ${primaryColor}80`,
                            borderRadius: 999,
                            padding: "8px 14px",
                            fontSize: 13,
                            fontWeight: 600,
                            marginBottom: 20,
                        }}
                    >
                        🚀 Abriendo Beta Privada pronto
                    </div>
                    <h1 style={{ margin: "0 0 8px", fontSize: "clamp(34px, 6vw, 58px)", lineHeight: 1.02, letterSpacing: "-0.04em" }}>
                        Visión Global. Control Total.
                    </h1>
                    <h2 style={{ margin: "0 0 16px", fontSize: "clamp(20px, 3.8vw, 34px)", lineHeight: 1.15, color: "#E2E8F0", fontWeight: 600 }}>
                        Centraliza los Action Plans de todas tus obras en un solo panel.
                    </h2>
                    <p style={{ margin: "0 auto 28px", maxWidth: 780, color: "#E2E8F0", fontSize: 17, lineHeight: 1.55 }}>
                        Deja de perder tiempo haciendo clic obra por obra en herramientas lentas. Unifica las tareas de tus equipos de construcción en un único cuadro de mando.
                    </p>

                    {/* Waitlist Form */}
                    <form
                        onSubmit={onSubmit}
                        aria-label="Formulario de lista de espera"
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 10,
                            justifyContent: "center",
                            alignItems: "center",
                            maxWidth: 680,
                            margin: "0 auto",
                        }}
                    >
                        <label htmlFor="zenith-waitlist-email" style={{ position: "absolute", left: -9999 }}>
                            Correo electrónico
                        </label>
                        <input
                            id="zenith-waitlist-email"
                            name="email"
                            type="email"
                            required
                            value={email}
                            disabled={formState === "submitting"}
                            aria-label="Correo electrónico para lista de espera"
                            aria-describedby="waitlist-status"
                            placeholder={waitlistPlaceholder}
                            onChange={(event) => setEmail(event.target.value)}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            style={{
                                flex: "1 1 320px",
                                minHeight: 52,
                                borderRadius: 12,
                                border: `1.5px solid ${isFocused ? primaryColor : `${primaryColor}73`}`,
                                background: "#1F3C88",
                                color: "#FFFFFF",
                                fontSize: 16,
                                padding: "0 16px",
                                outline: "none",
                                boxSizing: "border-box",
                                transition: "border-color 180ms ease, box-shadow 180ms ease",
                                boxShadow: isFocused ? `0 0 0 3px ${primaryColor}33` : "none",
                                opacity: formState === "submitting" ? 0.7 : 1,
                            }}
                        />
                        <button
                            type={formState === "success" ? "button" : "submit"}
                            onClick={formState === "success" ? resetForm : undefined}
                            onMouseEnter={() => setIsHoveringCTA(true)}
                            onMouseLeave={() => setIsHoveringCTA(false)}
                            disabled={formState === "submitting"}
                            style={{
                                minHeight: 52,
                                padding: "0 24px",
                                borderRadius: 12,
                                border: "none",
                                background: formState === "success" ? "#22C55E" : accentColor,
                                color: "#070D59",
                                fontWeight: 700,
                                fontSize: 16,
                                cursor: formState === "submitting" ? "not-allowed" : "pointer",
                                transition: "transform 180ms ease, filter 180ms ease, box-shadow 180ms ease",
                                transform: isHoveringCTA && formState !== "submitting" ? "translateY(-1px)" : "translateY(0)",
                                filter: isHoveringCTA && formState !== "submitting" ? "brightness(1.04)" : "brightness(1)",
                                boxShadow: isHoveringCTA && formState !== "submitting"
                                    ? `0 8px 24px ${accentColor}4D`
                                    : `0 4px 14px rgba(7, 13, 89, 0.25)`,
                                opacity: formState === "submitting" ? 0.7 : 1,
                            }}
                            aria-label={formState === "success" ? "Enviar otro correo" : ctaLabel}
                        >
                            {formState === "submitting" ? "Enviando..." : formState === "success" ? "¡Listo! Enviar otro" : ctaLabel}
                        </button>
                    </form>

                    {/* Status messages */}
                    <div
                        id="waitlist-status"
                        aria-live="polite"
                        aria-atomic="true"
                        style={{
                            marginTop: 12,
                            minHeight: 24,
                            fontSize: 14,
                            fontWeight: 600,
                        }}
                    >
                        {formState === "success" && (
                            <span style={{ color: "#22C55E" }}>
                                ¡Te sumaste! Te avisamos cuando abramos.
                            </span>
                        )}
                        {formState === "error" && (
                            <span style={{ color: "#EF4444" }}>
                                {errorMessage}
                            </span>
                        )}
                    </div>
                </section>

                {/* Dashboard Mockup */}
                <section aria-label="Panel de Action Plans de ejemplo" style={{ marginBottom: 44 }}>
                    <div
                        style={{
                            background: "#1F3C88",
                            border: `1px solid ${primaryColor}80`,
                            borderRadius: 18,
                            overflow: "hidden",
                            boxShadow: "0 30px 70px rgba(0, 0, 0, 0.35)",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 12,
                                padding: "12px 14px",
                                borderBottom: `1px solid ${primaryColor}59`,
                                background: "rgba(7, 13, 89, 0.55)",
                            }}
                        >
                            <div style={{ display: "flex", gap: 6 }} aria-hidden="true">
                                <span style={{ width: 10, height: 10, borderRadius: "50%", background: primaryColor, display: "inline-block" }} />
                                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#E2E8F0", display: "inline-block", opacity: 0.8 }} />
                                <span style={{ width: 10, height: 10, borderRadius: "50%", background: accentColor, display: "inline-block", opacity: 0.95 }} />
                            </div>
                            <div style={{ color: "#E2E8F0", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                Zenith PM · Panel de Action Plans
                            </div>
                        </div>

                        <div style={{ overflowX: "auto", padding: 14 }}>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                                    gap: 12,
                                }}
                            >
                                {columns.map((column) => (
                                    <div
                                        key={column.title}
                                        style={{
                                            background: "rgba(7, 13, 89, 0.42)",
                                            border: `1px solid ${primaryColor}4D`,
                                            borderRadius: 12,
                                            padding: 10,
                                        }}
                                    >
                                        <h3 style={{ margin: "0 0 10px", fontSize: 14, color: "#E2E8F0", letterSpacing: "-0.01em" }}>{column.title}</h3>
                                        <div style={{ display: "grid", gap: 8 }}>
                                            {column.tasks.map((task, index) => (
                                                <article
                                                    key={`${task.title}-${index}`}
                                                    style={{
                                                        borderRadius: 10,
                                                        background: "#1F3C88",
                                                        border: `1px solid ${primaryColor}47`,
                                                        padding: "10px 10px 9px",
                                                    }}
                                                >
                                                    <div style={{ fontSize: 13.5, lineHeight: 1.35, marginBottom: 8 }}>{task.title}</div>
                                                    <span
                                                        style={{
                                                            display: "inline-block",
                                                            fontSize: 11.5,
                                                            borderRadius: 999,
                                                            padding: "4px 8px",
                                                            background: task.chipBackground,
                                                            color: task.chipColor,
                                                            border: `1px solid ${primaryColor}40`,
                                                        }}
                                                    >
                                                        {task.site}
                                                    </span>
                                                </article>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Benefits */}
                <section aria-label="Beneficios de Zenith PM" style={{ marginBottom: 52 }}>
                    <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
                        {benefits.map((benefit) => (
                            <article
                                key={benefit.title}
                                style={{
                                    background: "#1F3C88",
                                    border: `1px solid ${primaryColor}73`,
                                    borderRadius: 14,
                                    padding: 16,
                                }}
                            >
                                <div style={{ marginBottom: 10 }}>{benefit.icon}</div>
                                <h3 style={{ margin: "0 0 6px", fontSize: 18, lineHeight: 1.2 }}>{benefit.title}</h3>
                                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45, color: "#E2E8F0" }}>{benefit.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Footer */}
                <footer
                    role="contentinfo"
                    style={{
                        borderTop: `1px solid ${primaryColor}59`,
                        paddingTop: 18,
                        color: "#E2E8F0",
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        gap: 8,
                        fontSize: 14,
                    }}
                >
                    <span>© Zenith PM {currentYear}.</span>
                    <span>Diseñado para los PMs que construyen el futuro.</span>
                </footer>
            </div>
        </main>
    )
}
