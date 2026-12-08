import styles from './snow.module.css'

const Snowflake = () => {
  const r = Math.floor(Math.random() * 10) % 3
  const size = r === 0 ? 'small' : r === 1 ? 'medium' : 'large'
  const blurR = Math.floor(Math.random() * 10) % 3
  const blur = size === 'large' ? blurR + 1 : blurR
  return (
    <div
      className={`${styles.snowflake} ${styles[size]}`}
      style={{
        left: `${Math.floor(Math.random() * 100)}%`,
        animationDelay: `${Math.floor(Math.random() * 60)}s`,
        filter: `blur( ${blur} )`,
      }}
    ></div>
  )
}

export const Snow = () => {
  return (
    <div className={styles.snowWrapper}>
      {[...new Array(150)].map((_, idx) => (
        <Snowflake key={idx} />
      ))}
    </div>
  )
}
