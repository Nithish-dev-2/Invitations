import { motion, useTransform, type MotionValue } from 'framer-motion'
import { vertical } from './artwork'
import type { invitation } from '../../../config/content'
import { FitText } from '../../common/FitText'

type Props = { time: MotionValue<number>, text: typeof invitation }

// Center, share of extra height, start time, available width on the 900px grid.
const lines = {
  blessing:   [556, .300, 1.48, 784],
  families:   [615, .338, 1.76, 760],
  invitation: [666, .376, 2.01, 760],
  presence:   [718, .414, 2.26, 784],
  groom:      [891, .630, 3.04, 712],
  join:       [969, .700, 3.50, 355],
  bride:     [1048, .770, 3.86, 649],
  occasion:  [1138, .870, 4.68, 641],
}

const styleByLine: Record<keyof typeof lines, string> = {
  blessing: 'italic text-[4.95cqw]',
  families: '',
  invitation: '',
  presence: '',
  groom: 'text-[9.35cqw] uppercase [--tracking:0.08em] text-[#800e13]',
  join: 'text-[8.4cqw] text-[#a96812] italic [text-shadow:0_0.13cqw_0.13cqw_#fff2be]',
  bride: 'text-[9.35cqw] uppercase [--tracking:0.08em] text-[#800e13]',
  occasion: 'text-[3.39cqw] [--tracking:0.11em] uppercase font-semibold text-[#80161b]',
}

function Line({ id, time, text }: Props & { id: keyof typeof lines }) {
  const [center, weight, start, width] = lines[id]
  const name = id === 'groom' || id === 'bride'
  const p = useTransform(time, [start, start + (name ? 1.04 : .78)], [0, 1])
  const opacity = useTransform(p, [0, .6, 1], [0, .98, 1])
  const y = useTransform(p, n => (name ? 32 : 24) * Math.pow(1 - n, 3) + '%')
  const clipPath = useTransform(p, n => n >= 1 ? 'none' : `inset(-40% ${100 - 112 * n}% -40% -10%)`)
  return <span
    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 [&_.kk-fit>span]:[letter-spacing:var(--tracking,normal)] [&_.kk-fit>span]:[text-indent:var(--tracking,0)] ${styleByLine[id]}`}
    data-copy={id}
    style={{ top: vertical(center, weight), width: width / 9 + '%' }}>
    <motion.span className="block" style={{ y, opacity, clipPath: name ? clipPath : undefined }}>
      <FitText>{text[id]}</FitText>
    </motion.span>
  </span>
}

export function Lettering(props: Props) {
  return <div className="font-['EB_Garamond',Georgia,'Times_New_Roman',serif] [font-kerning:normal] [font-variant-ligatures:common-ligatures] text-[#553020] text-[4.9cqw] text-center [&_h2]:m-0 [&_h2]:[font:inherit] [&_p]:m-0 [&_p]:[font:inherit]">
    <p>
      <Line id="blessing" {...props} />{' '}
      <Line id="families" {...props} />{' '}
      <Line id="invitation" {...props} />{' '}
      <Line id="presence" {...props} />
    </p>
    <h2>
      <Line id="groom" {...props} />{' '}
      <Line id="join" {...props} />{' '}
      <Line id="bride" {...props} />
    </h2>
    <p><Line id="occasion" {...props} /></p>
  </div>
}
