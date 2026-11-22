import React from 'react'
import { trackEvent } from '../../utils/analytics'

const CV_URL = 'https://bit.ly/m-adib-aulia-cv'

const CTA = ({ onNavigateUiUx }) => {
  const uiuxHref = `${import.meta.env.BASE_URL}ui-ux`

  const handleUiUxClick = (e) => {
    trackEvent('cta_click', {
      label: 'UI/UX Portfolio',
      location: 'main_hero',
      target_url: uiuxHref,
    })
    if (onNavigateUiUx) {
      e.preventDefault()
      onNavigateUiUx()
    }
  }

  return (
    <div className='cta'>
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className='btn'
          onClick={() =>
            trackEvent('cv_download_click', {
              source: 'main_hero',
              target_url: CV_URL,
            })
          }
        >
          My CV
        </a>
        <a href={uiuxHref} onClick={handleUiUxClick} className='btn btn-primary'>UI/UX Portfolio</a>
        <a
          href="#contact"
          className='btn'
          onClick={() =>
            trackEvent('cta_click', {
              label: "Let's Talk!",
              location: 'main_hero',
              target_section: '#contact',
            })
          }
        >
          Let's Talk!
        </a>
    </div>
  )
}

export default CTA
