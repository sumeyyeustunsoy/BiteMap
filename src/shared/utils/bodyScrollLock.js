let lockCount = 0
let savedScrollY = 0
let savedStyles = null

export function lockBodyScroll() {
  if (lockCount === 0) {
    const body = document.body
    const root = document.documentElement
    savedScrollY = window.scrollY
    savedStyles = {
      rootOverflow: root.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
    }
    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${savedScrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
  }
  lockCount += 1
}

export function unlockBodyScroll() {
  if (lockCount === 0) return
  lockCount -= 1
  if (lockCount > 0 || !savedStyles) return

  const body = document.body
  const root = document.documentElement
  root.style.overflow = savedStyles.rootOverflow
  body.style.overflow = savedStyles.bodyOverflow
  body.style.position = savedStyles.bodyPosition
  body.style.top = savedStyles.bodyTop
  body.style.left = savedStyles.bodyLeft
  body.style.right = savedStyles.bodyRight
  body.style.width = savedStyles.bodyWidth
  savedStyles = null
  window.scrollTo(0, savedScrollY)
}
