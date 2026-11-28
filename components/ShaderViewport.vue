<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js"
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader.js"

const props = defineProps({
  sceneType: { type: String, default: "cornellbox" },
  initialMode: { type: String, default: "shaded" },
})

const container = ref(null)
const mode = ref(props.initialMode)
const projection = ref("perspective")

let renderer,
  scene,
  activeCamera,
  perspCamera,
  orthoCamera,
  controls,
  rootGroup,
  frameId,
  resizeObserver
const meshes = []
const wireMeshes = []
const animated = []

const camPos = [0, 0.05, 2.2]
const orthoHalfHeight = 0.85

const getOrthoBounds = (aspect) => {
  const halfH = orthoHalfHeight
  const halfW = halfH * aspect
  return { left: -halfW, right: halfW, top: halfH, bottom: -halfH }
}

const syncCamerasToSize = (w, h) => {
  const aspect = w / h
  if (perspCamera) {
    perspCamera.aspect = aspect
    perspCamera.updateProjectionMatrix()
  }
  if (orthoCamera) {
    const { left, right, top, bottom } = getOrthoBounds(aspect)
    orthoCamera.left = left
    orthoCamera.right = right
    orthoCamera.top = top
    orthoCamera.bottom = bottom
    orthoCamera.updateProjectionMatrix()
  }
}

const setProjection = (nextProj) => {
  projection.value = nextProj
  const prevPos = activeCamera
    ? activeCamera.position.clone()
    : new THREE.Vector3(...camPos)
  activeCamera = nextProj === "orthographic" ? orthoCamera : perspCamera
  activeCamera.position.copy(prevPos)

  if (controls) {
    controls.object = activeCamera
    controls.update()
  }
}

const setMode = (nextMode) => {
  mode.value = nextMode
  meshes.forEach((m) => {
    m.visible = nextMode !== "wireframe"
    m.material =
      nextMode === "normals"
        ? new THREE.MeshNormalMaterial()
        : m.userData.origMat
  })
  wireMeshes.forEach((w) => {
    w.visible = nextMode === "wireframe"
  })
}

const addPart = (geo, mat, pos = [0, 0, 0], wireColor = 0xff2a85) => {
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(...pos)
  mesh.userData.origMat = mat
  rootGroup.add(mesh)
  meshes.push(mesh)

  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(geo),
    new THREE.LineBasicMaterial({
      color: wireColor,
      transparent: true,
      opacity: 0.5,
    }),
  )
  wire.position.copy(mesh.position)
  rootGroup.add(wire)
  wireMeshes.push(wire)

  return { mesh, wire }
}

const convertToShadedMaterial = (srcMat) => {
  const name = srcMat?.name || ""
  const baseColor = srcMat?.color
    ? srcMat.color.clone()
    : new THREE.Color(0xcccccc)

  baseColor.r = Math.min(baseColor.r, 1)
  baseColor.g = Math.min(baseColor.g, 1)
  baseColor.b = Math.min(baseColor.b, 1)

  if (name === "light") {
    return new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: new THREE.Color(0xfff4d6),
      emissiveIntensity: 1.5,
      roughness: 0.4,
      side: THREE.DoubleSide,
    })
  }

  if (name === "sphere") {
    return new THREE.MeshPhysicalMaterial({
      color: 0xff4d6d,
      roughness: 0.12,
      metalness: 0.1,
      ior: 1.06,
      transmission: 0.45,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    })
  }

  if (name === "white") {
    return new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.85,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  }

  return new THREE.MeshStandardMaterial({
    color: baseColor,
    roughness: 0.75,
    metalness: 0.05,
    side: THREE.DoubleSide,
  })
}

const setupCornellBox = (obj) => {
  obj.traverse((child) => {
    if (!child.isMesh) return

    if (!child.geometry.attributes.normal) {
      child.geometry.computeVertexNormals()
    }

    const mats = Array.isArray(child.material)
      ? child.material
      : [child.material]
    const converted = mats.map((m) => convertToShadedMaterial(m))
    const finalMat = converted.length === 1 ? converted[0] : converted

    child.material = finalMat
    child.userData.origMat = finalMat
    child.castShadow = true
    child.receiveShadow = true
    meshes.push(child)

    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(child.geometry),
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.35,
      }),
    )
    wire.position.copy(child.position)
    wire.rotation.copy(child.rotation)
    wire.scale.copy(child.scale)
    rootGroup.add(wire)
    wireMeshes.push(wire)
  })
}

const baseUrl = import.meta.env.BASE_URL || "/"
const assetPath = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`

const buildScene = () => {
  if (props.sceneType === "cornellbox") {
    const mtlLoader = new MTLLoader()
    mtlLoader.setPath(assetPath)
    mtlLoader.load("cornell_box.mtl", (materials) => {
      materials.preload()
      const objLoader = new OBJLoader()
      objLoader.setMaterials(materials)
      objLoader.setPath(assetPath)
      objLoader.load("cornell_box.obj", (obj) => {
        rootGroup.add(obj)
        setupCornellBox(obj)
        setMode(mode.value)
      })
    })
    return
  }

  const cyan = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    roughness: 0.25,
    metalness: 0.5,
  })
  const magenta = new THREE.MeshStandardMaterial({
    color: 0xff2a85,
    roughness: 0.3,
    metalness: 0.5,
  })

  if (props.sceneType === "pipeline") {
    ;[-1.5, -0.5, 0.5, 1.5].forEach((x, i) => {
      const part = addPart(
        new THREE.BoxGeometry(0.65, 1, 0.25),
        i % 2 ? magenta : cyan,
        [x, 0, 0],
      )
      animated.push({ ...part, phase: i * 1.2, bob: true })
    })
  } else {
    const knot = addPart(new THREE.TorusKnotGeometry(0.95, 0.3, 140, 28), cyan)
    animated.push({ ...knot, spin: 0.008 })
  }

  setMode(mode.value)
}

onMounted(() => {
  const el = container.value
  const w = el.clientWidth || 400
  const h = el.clientHeight || 320
  const aspect = w / h

  scene = new THREE.Scene()
  perspCamera = new THREE.PerspectiveCamera(45, aspect, 0.1, 100)
  perspCamera.position.set(...camPos)

  const { left, right, top, bottom } = getOrthoBounds(aspect)
  orthoCamera = new THREE.OrthographicCamera(left, right, top, bottom, 0.1, 100)
  orthoCamera.position.set(...camPos)

  activeCamera = perspCamera

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setSize(w, h)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  el.appendChild(renderer.domElement)

  controls = new OrbitControls(activeCamera, renderer.domElement)
  controls.enableDamping = true

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.0)
  keyLight.position.set(1.8, 2.4, 2.2)
  keyLight.castShadow = true

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.75)
  fillLight.position.set(-2.0, 0.8, 1.5)

  const interiorLight = new THREE.PointLight(0xfff1d6, 1.4, 4.5)
  interiorLight.position.set(0, 0.32, 0)

  scene.add(
    keyLight,
    fillLight,
    interiorLight,
    new THREE.AmbientLight(0x334155, 0.55),
  )

  rootGroup = new THREE.Group()
  scene.add(rootGroup)

  buildScene()

  resizeObserver = new ResizeObserver(() => {
    if (!el.clientWidth || !el.clientHeight) return
    syncCamerasToSize(el.clientWidth, el.clientHeight)
    renderer.setSize(el.clientWidth, el.clientHeight)
  })
  resizeObserver.observe(el)

  let t = 0
  const animate = () => {
    frameId = requestAnimationFrame(animate)
    t += 0.03

    if (props.sceneType !== "cornellbox") {
      rootGroup.rotation.y += 0.004
    }

    animated.forEach((item) => {
      if (item.spin) {
        item.mesh.rotation.y += item.spin
        item.wire.rotation.copy(item.mesh.rotation)
      }
      if (item.bob) {
        item.mesh.position.y = Math.sin(t + item.phase) * 0.08
        item.wire.position.copy(item.mesh.position)
      }
    })

    controls.update()
    renderer.render(scene, activeCamera)
  }
  animate()
})

onUnmounted(() => {
  cancelAnimationFrame(frameId)
  resizeObserver?.disconnect()
  controls?.dispose()
  renderer?.dispose()
})
</script>

<template>
  <div
    class="relative w-full h-full rounded-xl overflow-hidden border border-fuchsia-500/40 bg-[#07070D]/90"
  >
    <div
      ref="container"
      class="w-full h-full cursor-grab active:cursor-grabbing"
    />

    <div
      class="absolute top-2.5 left-3 font-mono text-[10px] px-2 py-0.5 rounded bg-black/80 border border-cyan-400/50 text-cyan-300 uppercase"
    >
      {{ sceneType }}
    </div>

    <div
      class="absolute top-2.5 right-3 flex gap-1 bg-black/80 p-1 rounded border border-fuchsia-500/40 font-mono text-[10px]"
    >
      <button
        v-for="p in ['perspective', 'orthographic']"
        :key="p"
        @click="setProjection(p)"
        :class="
          projection === p
            ? 'bg-fuchsia-500 text-white font-bold'
            : 'text-slate-400'
        "
        class="px-1.5 py-0.5 rounded uppercase cursor-pointer"
      >
        {{ p }}
      </button>
    </div>

    <div
      class="absolute bottom-2.5 left-3 flex gap-1 bg-black/80 p-1 rounded border border-cyan-500/40 font-mono text-[10px]"
    >
      <button
        v-for="m in ['shaded', 'normals', 'wireframe']"
        :key="m"
        @click="setMode(m)"
        :class="
          mode === m ? 'bg-cyan-400 text-slate-950 font-bold' : 'text-slate-400'
        "
        class="px-2 py-0.5 rounded uppercase cursor-pointer"
      >
        {{ m }}
      </button>
    </div>
  </div>
</template>
