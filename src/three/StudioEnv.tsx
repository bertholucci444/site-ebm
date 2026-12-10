import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'

/**
 * Environment map de estúdio escuro, gerado em código (sem baixar HDR):
 * faixas de luz branca e roxa que o cromo do E reflete.
 */
export function StudioEnv() {
  const { gl, scene } = useThree()
  useEffect(() => {
    const room = new THREE.Scene()
    room.background = new THREE.Color('#030304')
    const strip = (color: string, intensity: number, pos: [number, number, number], rot: [number, number, number], size: [number, number]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(size[0], size[1]),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide, toneMapped: false }),
      )
      m.position.set(...pos)
      m.rotation.set(...rot)
      room.add(m)
    }
    const P = Math.PI
    strip('#ffffff', 4, [0, 5, -1], [P / 2, 0, 0], [12, 1.4]) // luz de cima
    strip('#ffffff', 2.2, [-5, 1, 0], [0, P / 2, 0], [9, 0.6]) // faixa esquerda
    strip('#ffffff', 1.6, [5, -0.5, 0], [0, -P / 2, 0], [9, 0.45]) // faixa direita
    strip('#ffffff', 1.2, [0, 0.6, 6], [0, 0, 0], [7, 0.8]) // frontal
    strip('#A63CFF', 3, [0, -5, 1], [-P / 2, 0, 0], [12, 3]) // chão roxo
    strip('#A63CFF', 3.5, [0, 0, -6], [0, 0, 0], [8, 5]) // fundo roxo
    strip('#C48BFF', 2, [4, 3, 4], [0, -P / 4, 0], [3, 3]) // recorte lilás
    const pmrem = new THREE.PMREMGenerator(gl)
    const rt = pmrem.fromScene(room, 0.02)
    scene.environment = rt.texture
    return () => {
      scene.environment = null
      rt.dispose()
      pmrem.dispose()
      room.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          ;(o.material as THREE.Material).dispose()
        }
      })
    }
  }, [gl, scene])
  return null
}
