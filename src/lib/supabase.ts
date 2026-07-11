const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export async function insertWaitlistEmail(email: string): Promise<{ error?: string }> {
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
        return { error: "Configuración de Supabase no encontrada." }
    }

    const response = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_ANON_KEY,
            "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
            "Prefer": "return=minimal",
        },
        body: JSON.stringify({ email }),
    })

    if (!response.ok) {
        if (response.status === 409) {
            return { error: "Este correo ya está en la lista." }
        }
        return { error: "Error al guardar. Intentá de nuevo." }
    }

    return {}
}
