export function LayersIcon(props: { color: string }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3L21 8L12 13L3 8L12 3Z" stroke={props.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 12L12 17L21 12" stroke={props.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3 16L12 21L21 16" stroke={props.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}
