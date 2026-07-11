export function CheckCircleIcon(props: { color: string }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke={props.color} strokeWidth="1.8" />
            <path d="M8 12.5L10.8 15.2L16.5 9.8" stroke={props.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}
