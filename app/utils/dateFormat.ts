export enum DateStyle {
    LONG = "long",
    SHORT = "short"
}
export const dateFormat = (data: Date, style: DateStyle) => {
    return new Intl.DateTimeFormat('pt-BR', { dateStyle: style }).format(new Date(data))
}