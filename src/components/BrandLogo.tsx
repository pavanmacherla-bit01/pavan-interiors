import { BRAND_ICON_SRC } from '../lib/brand'

type Props = {
  className?: string
  loading?: 'eager' | 'lazy'
}

export const BrandLogo = ({ className = '', loading = 'eager' }: Props) => (
  <span className={`brand-lockup ${className}`} role="img" aria-label="Pavan Interiors — Design, Decor, Live Better">
    <img
      src={BRAND_ICON_SRC}
      alt=""
      width={320}
      height={194}
      loading={loading}
      decoding="async"
      className="brand-lockup__mark"
    />
    <span className="brand-lockup__words">
      <span className="brand-lockup__name">PAVAN</span>
      <span className="brand-lockup__sub">INTERIORS</span>
      <span className="brand-lockup__tag">DESIGN • DECOR • LIVE BETTER</span>
    </span>
  </span>
)
