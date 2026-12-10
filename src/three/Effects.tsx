import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'

/** Pós-processamento (só no desktop): bloom do neon + vinheta leve. */
export default function Effects() {
  return (
    <EffectComposer multisampling={4} enableNormalPass={false}>
      <Bloom mipmapBlur intensity={0.9} luminanceThreshold={0.9} luminanceSmoothing={0.1} radius={0.7} />
      <Vignette offset={0.25} darkness={0.55} />
    </EffectComposer>
  )
}
