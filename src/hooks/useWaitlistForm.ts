import { useState, useCallback, useTransition } from "react"
import { insertWaitlistEmail } from "../lib/supabase"

type FormState = "idle" | "submitting" | "success" | "error"

export function useWaitlistForm() {
    const [email, setEmail] = useState("")
    const [formState, setFormState] = useState<FormState>("idle")
    const [errorMessage, setErrorMessage] = useState("")
    const [isFocused, setIsFocused] = useState(false)
    const [isHoveringCTA, setIsHoveringCTA] = useState(false)
    const [isPending, startTransition] = useTransition()

    const onSubmit = useCallback(
        (event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault()

            if (!email || formState === "submitting") return

            startTransition(() => {
                setFormState("submitting")
            })

            insertWaitlistEmail(email)
                .then((result) => {
                    startTransition(() => {
                        if (result.error) {
                            setFormState("error")
                            setErrorMessage(result.error)
                        } else {
                            setFormState("success")
                        }
                    })
                })
                .catch(() => {
                    startTransition(() => {
                        setFormState("error")
                        setErrorMessage("Error de conexión. Intentá de nuevo.")
                    })
                })
        },
        [email, formState]
    )

    const resetForm = useCallback(() => {
        startTransition(() => {
            setEmail("")
            setFormState("idle")
            setErrorMessage("")
        })
    }, [])

    return {
        email,
        setEmail,
        formState,
        errorMessage,
        isFocused,
        setIsFocused,
        isHoveringCTA,
        setIsHoveringCTA,
        isPending,
        onSubmit,
        resetForm,
    }
}
