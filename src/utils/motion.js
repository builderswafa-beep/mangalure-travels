/**
 * motion.js — Creative Motion Design Utilities for MangaloreTravells.com
 * Provides lightweight, 60fps cursor-responsive interactions, magnetic CTAs,
 * and proximity micro-interactions without triggering React re-renders.
 */

export const isReducedMotion = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const canHover = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

/**
 * Attaches magnetic hover effect to elements matching a selector or ref.
 * Maximum displacement is strictly limited to 3–5px to preserve subtlety.
 */
export function attachMagneticEffect(element, options = {}) {
  if (!element || isReducedMotion() || !canHover()) return () => {}

  const maxOffset = options.maxOffset || 4
  const springDamping = options.damping || 0.2
  let targetX = 0
  let targetY = 0
  let currentX = 0
  let currentY = 0
  let animId = null
  let isHovered = false

  const animate = () => {
    // Spring interpolation (lerp)
    currentX += (targetX - currentX) * springDamping
    currentY += (targetY - currentY) * springDamping

    element.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`

    // Stop animating if rested and not hovered
    if (!isHovered && Math.abs(targetX - currentX) < 0.05 && Math.abs(targetY - currentY) < 0.05) {
      element.style.transform = ''
      animId = null
      return
    }

    animId = requestAnimationFrame(animate)
  }

  const onMouseMove = (e) => {
    const rect = element.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)

    // Normalize to maxOffset
    const factorX = relX / (rect.width / 2)
    const factorY = relY / (rect.height / 2)

    targetX = Math.max(-maxOffset, Math.min(maxOffset, factorX * maxOffset))
    targetY = Math.max(-maxOffset, Math.min(maxOffset, factorY * maxOffset)) - 2.5

    isHovered = true
    if (!animId) {
      animId = requestAnimationFrame(animate)
    }
  }

  const onMouseLeave = () => {
    isHovered = false
    targetX = 0
    targetY = 0
  }

  element.addEventListener('mousemove', onMouseMove, { passive: true })
  element.addEventListener('mouseleave', onMouseLeave, { passive: true })

  return () => {
    element.removeEventListener('mousemove', onMouseMove)
    element.removeEventListener('mouseleave', onMouseLeave)
    if (animId) cancelAnimationFrame(animId)
    element.style.transform = ''
  }
}

/**
 * Cursor-proximity interaction for icon elements within a container.
 * Reacts smoothly when cursor enters within proximity radius (60-100px).
 * Displaces icon by 3-6px toward or away from cursor with spring physics.
 */
export function attachProximityEffect(container, iconSelector, options = {}) {
  if (!container || isReducedMotion() || !canHover()) return () => {}

  const radius = options.radius || 90 // 60-100px radius
  const maxMove = options.maxMove || 5 // 3-6px movement
  let mouseX = -9999
  let mouseY = -9999
  let animId = null
  let isMoving = false

  const iconItems = Array.from(container.querySelectorAll(iconSelector)).map(el => ({
    el,
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
  }))

  if (iconItems.length === 0) return () => {}

  const updateIcons = () => {
    let hasMotion = false

    iconItems.forEach(item => {
      const rect = item.el.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const dist = Math.hypot(mouseX - centerX, mouseY - centerY)

      if (dist < radius && isMoving) {
        // Calculate vector from icon to cursor
        const angle = Math.atan2(mouseY - centerY, mouseX - centerX)
        const intensity = (1 - dist / radius) // 0 to 1
        item.targetX = Math.cos(angle) * maxMove * intensity
        item.targetY = Math.sin(angle) * maxMove * intensity
      } else {
        item.targetX = 0
        item.targetY = 0
      }

      // Smooth lerp
      item.currentX += (item.targetX - item.currentX) * 0.22
      item.currentY += (item.targetY - item.currentY) * 0.22

      if (Math.abs(item.currentX) > 0.05 || Math.abs(item.currentY) > 0.05) {
        item.el.style.transform = `translate3d(${item.currentX.toFixed(2)}px, ${item.currentY.toFixed(2)}px, 0)`
        hasMotion = true
      } else {
        item.el.style.transform = ''
      }
    })

    if (hasMotion || isMoving) {
      animId = requestAnimationFrame(updateIcons)
    } else {
      animId = null
    }
  }

  const onMouseMove = (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
    isMoving = true
    if (!animId) {
      animId = requestAnimationFrame(updateIcons)
    }
  }

  const onMouseLeave = () => {
    isMoving = false
    mouseX = -9999
    mouseY = -9999
  }

  container.addEventListener('mousemove', onMouseMove, { passive: true })
  container.addEventListener('mouseleave', onMouseLeave, { passive: true })

  return () => {
    container.removeEventListener('mousemove', onMouseMove)
    container.removeEventListener('mouseleave', onMouseLeave)
    if (animId) cancelAnimationFrame(animId)
    iconItems.forEach(item => { item.el.style.transform = '' })
  }
}
