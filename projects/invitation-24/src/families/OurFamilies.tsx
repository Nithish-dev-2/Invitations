import courtyard from './art/01-courtyard.webp'
import swing from './art/02-swing.webp'
import plumeria from './art/03-plumeria.webp'
import lotus from './art/04-lotus.svg'
import divider from './art/05-divider.svg'
import './families.css'

type Family = { name: string; relationship: string; parents: [string, string] }
type Props = { first?: Family; second?: Family; animate?: boolean }

function Household({ name, relationship, parents }: Family) {
  return (
    <>
      <h3 className="of-name">{name}</h3>
      <p className="of-role">{relationship}</p>
      <p className="of-parents">
        {parents[0]} <span>&amp;</span> {parents[1]}
      </p>
    </>
  )
}

export default function OurFamilies({
  first = { name: 'Karthik', relationship: 'Son of', parents: ['Rajendran', 'Lakshmi'] },
  second = {
    name: 'Ananya',
    relationship: 'Daughter of',
    parents: ['Srinivasan', 'Meenakshi'],
  },
  animate = true,
}: Props) {
  return (
    <section className="of-wrap" aria-label="Our Families">
      <div className={animate ? 'of-page of-live' : 'of-page'}>
        <div className="of-picture" aria-hidden="true">
          <img className="of-back" src={courtyard} alt="" />
          <i className="of-shadow" />
          <div className="of-assembly">
            <img src={swing} alt="" />
          </div>
          <img className="of-sprig" src={plumeria} alt="" />
        </div>
        <h2 className="of-heading">Our Families</h2>
        <img className="of-lotus" src={lotus} alt="" />
        <p className="of-intro">
          Two homes taught us how to love.
          <br />
          Now we’re building one of our own.
        </p>
        <div className="of-first">
          <Household {...first} />
        </div>
        <img className="of-rule" src={divider} alt="" />
        <div className="of-second">
          <Household {...second} />
        </div>
      </div>
    </section>
  )
}
