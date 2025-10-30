
import styles from "./Spinner.module.css"

export const Spinner = ({ size = 'medium'}: {size: 'small' | 'medium' | 'large'}) => {
    const style = {
        small: {
            width: "28px",
            height: "28px"
        },
        medium: {
            width: "56px",
            height: "56px"
        },
        large: {
            width: "112px",
            height: "112px"
        }
    }
    return <div className={styles.spinner} style={style[size]}></div>
}
