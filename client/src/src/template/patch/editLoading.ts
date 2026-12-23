export async function withEditLoading(
    loading: { on(): void; off(): void },
    edit: () => Promise<void>,
): Promise<void> {
    loading.on()
    try {
        await edit()
    } finally {
        loading.off()
    }
}
