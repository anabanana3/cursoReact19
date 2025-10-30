import styles from "./Card.module.css"

export const Card = ({ colorTexto = '#000', textoPrimario='default', textoSecundario='default2' } : {colorTexto: string; textoSecundario: string; textoPrimario: string}) => {
    return (
        <div className={styles.card} style={{ color: colorTexto }}>
            <div className={styles["first-content"]}>
                <span>{textoPrimario}</span>
            </div>
            <div className={styles["second-content"]}>
                <span>{textoSecundario}</span>
            </div>
        </div>
    )
}