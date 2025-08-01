interface articlePayload{
    url: string,
    title: string,
    source: string
}

export interface article{
    id: string,
    url: string,
    fetchedAt: Date,
    payload: articlePayload,
    tsv: string
}