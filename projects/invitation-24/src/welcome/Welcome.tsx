import court from './art/court.webp'
import full from './art/welcome.webp'
import branch from './art/branch.webp'
import lotus from './art/lotus.webp'
import uruli from './art/uruli.webp'
import petal from './art/petal.webp'
import './welcome.css'

type Props = { first?: string; second?: string; flat?: boolean }

// The default is a complete, readable section even without a motion library.
export default function Welcome({ first = 'Karthik', second = 'Ananya', flat = false }: Props) {
  return (
    <section className="cw-page" aria-label="A welcome from the couple">
      <div className="cw-art" aria-hidden="true">
        <img className="cw-painting" src={flat ? full : court} alt="" />
        {!flat && (
          <>
            <img className="cw-blossom" src={branch} alt="" />
            <div className="cw-vessel">
              <img src={uruli} alt="" />
            </div>
            <img className="cw-petal" src={petal} alt="" />
          </>
        )}
      </div>
      <h2 className="cw-greeting">
        <span className="cw-ink-sweep">Welcome</span>
      </h2>
      <img className="cw-emblem" src={lotus} alt="" />
      <p className="cw-lead">
        <span className="cw-line-mask">
          <span className="cw-line-inner">When we picture our wedding day,</span>
        </span>
        <span className="cw-line-mask">
          <span className="cw-line-inner">we see you there with us.</span>
        </span>
      </p>
      <p className="cw-message">
        <span className="cw-line-mask">
          <span className="cw-line-inner">With the blessings of our families,</span>
        </span>
        <span className="cw-line-mask">
          <span className="cw-line-inner">we invite you to share in the rituals,</span>
        </span>
        <span className="cw-line-mask">
          <span className="cw-line-inner">the laughter and the joy of our</span>
        </span>
        <span className="cw-line-mask">
          <span className="cw-line-inner">first day as husband and wife.</span>
        </span>
      </p>
      <p className="cw-signoff">With love</p>
      <p className="cw-names">
        <span className="cw-name-l">{first}</span>{' '}
        <span className="cw-name-amp">&amp;</span>{' '}
        <span className="cw-name-r">{second}</span>
      </p>
    </section>
  )
}
