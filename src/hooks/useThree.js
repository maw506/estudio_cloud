import { useEffect } from 'react'
import * as THREE from 'three'

export function useThree(mountRef) {
  useEffect(() => {
    if (!mountRef.current) return undefined

    const mountNode = mountRef.current

    let width = mountNode.clientWidth
    let height = mountNode.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.domElement.style.pointerEvents = 'none'
    mountNode.appendChild(renderer.domElement)

    const particlesGeometry = new THREE.BufferGeometry()
    const particleCount = 200
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount * 3; i += 1) {
      positions[i] = (Math.random() - 0.5) * 20
      colors[i] = Math.random()
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.05,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    })

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial)
    scene.add(particlesMesh)

    const nodes = []
    const nodeMaterials = []
    const nodeGeometries = []
    const nodeColors = [0x00ffff, 0xbd00ff, 0x00ff9d]

    for (let i = 0; i < 8; i += 1) {
      const geometry = new THREE.TorusGeometry(0.15, 0.05, 16, 100)
      const material = new THREE.MeshPhongMaterial({
        color: nodeColors[i % 3],
        emissive: nodeColors[i % 3],
        emissiveIntensity: 2,
        wireframe: true,
      })
      const node = new THREE.Mesh(geometry, material)

      node.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12)

      scene.add(node)
      nodes.push(node)
      nodeGeometries.push(geometry)
      nodeMaterials.push(material)
    }

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    const pointLight = new THREE.PointLight(0x00ffff, 2, 50)

    pointLight.position.set(5, 5, 5)
    scene.add(ambientLight)
    scene.add(pointLight)

    camera.position.z = 8

    let animationId = 0
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      particlesMesh.rotation.y += 0.0008
      particlesMesh.rotation.z += 0.0003

      const time = Date.now() * 0.001
      nodes.forEach((node, index) => {
        node.rotation.y += 0.02
        node.rotation.x += 0.01
        node.position.y += Math.sin(time + index) * 0.005
      })

      renderer.render(scene, camera)
    }

    const handleResize = () => {
      if (!mountRef.current) return

      width = mountRef.current.clientWidth
      height = mountRef.current.clientHeight

      renderer.setSize(width, height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    window.addEventListener('resize', handleResize)
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)

      particlesGeometry.dispose()
      particlesMaterial.dispose()
      nodeGeometries.forEach((geometry) => geometry.dispose())
      nodeMaterials.forEach((material) => material.dispose())
      renderer.dispose()

      if (mountNode.contains(renderer.domElement)) {
        mountNode.removeChild(renderer.domElement)
      }
    }
  }, [mountRef])
}
