import { useEffect, useState } from 'react'
import { assetUrl } from '../utils/assetUrl'
import { ArrowRight } from 'lucide-react'

export default function LogoIntro({ onEnter }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    document.body.classList.add('intro-active')
    return () => document.body.classList.remove('intro-active')
  }, [])

  const enter = () => {
    setVisible(false)
    window.setTimeout(onEnter, 650)
  }

  return (
    <div className={visible ? 'logo-intro' : 'logo-intro is-leaving'} aria-label="Welcome to Lakshmi Enterprises">
      <div className="intro-mark">
        <span className="intro-line intro-line-one" />
        <span className="intro-line intro-line-two" />
        <img src={assetUrl('images/logo.png')} alt="Lakshmi Enterprises original logo" />
        <p>Electrical Contacts & Industrial Rivets</p>
        <button type="button" onClick={enter}>
          Enter website <ArrowRight size={18} />
        </button>
      </div>
    </div>
  )
}
