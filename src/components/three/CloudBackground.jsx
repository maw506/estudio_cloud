import { useRef } from 'react'
import { useThree } from '../../hooks/useThree'

function CloudBackground() {
  const mountRef = useRef(null)

  useThree(mountRef)

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 z-0 opacity-50" />
}

export default CloudBackground
