import { useCallback, useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { InboxOutlined, LoadingOutlined, FileAddOutlined, CloudUploadOutlined } from "@ant-design/icons"
import { Upload, Spin, Typography, message } from "antd"
import type { UploadProps, RcFile } from "antd/es/upload"
import Worker from "./myWorker?worker"
import styles from "./App.module.less"
import { BuildMesh } from "./config"

const { Dragger } = Upload
const { Title, Paragraph } = Typography

function App() {
  const [filePath, setFilePath] = useState("")
  const [loading, setLoading] = useState(false)
  const [isFinilsh, setIsFinilsh] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)
  const myWorker = useRef<Worker>(null)

  const beforeUpload: UploadProps['beforeUpload'] = useCallback((file: RcFile) => {
    const isValidType = file.name.toLowerCase().endsWith('.stp') || file.name.toLowerCase().endsWith('.step')
    if (!isValidType) {
      message.error('Please upload STEP/STP files only (.stp or .step)')
      return false
    }
    const blob = new Blob([file])
    const url = URL.createObjectURL(blob)
    setFilePath(url)
    setLoading(true)
    return false
  }, [])

  const renderCanvas = useCallback((StpData: THREE.Object3D<THREE.Object3DEventMap>) => {
    if (!myWorker.current || !canvasRef.current) return
    const scene = new THREE.Scene()
    const render = new THREE.WebGLRenderer({
      antialias: true,
    })
    const camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 5000)
    const controls = new OrbitControls(camera, render.domElement)
    scene.background = new THREE.Color(0xf0f2f5)
    camera.position.set(30, 10, 500)
    render.setSize(window.innerWidth, window.innerHeight)
    render.setPixelRatio(window.devicePixelRatio)
    canvasRef.current.appendChild(render.domElement)

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight1.position.set(10, 10, 10)
    scene.add(directionalLight1)

    const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.4)
    directionalLight2.position.set(-10, 5, -10)
    scene.add(directionalLight2)

    const directionalLight3 = new THREE.DirectionalLight(0xffffff, 0.3)
    directionalLight3.position.set(0, -5, 10)
    scene.add(directionalLight3)

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.3)
    scene.add(hemiLight)

    controls.enablePan = true
    controls.enableZoom = true
    controls.enableRotate = true
    controls.enableDamping = true
    controls.dampingFactor = 0.05
    controls.minDistance = 0.1
    controls.maxDistance = 5000
    camera.position.z = 5
    scene.add(StpData)

    const box = new THREE.Box3().setFromObject(StpData)
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    const scaleFactor = (Math.min(window.innerWidth, window.innerHeight) * 0.6) / maxDim
    StpData.scale.set(scaleFactor, scaleFactor, scaleFactor)

    const scaledBox = new THREE.Box3().setFromObject(StpData)
    const scaledCenter = scaledBox.getCenter(new THREE.Vector3())
    controls.target.copy(scaledCenter)
    camera.position.set(
      scaledCenter.x + maxDim * scaleFactor * 1.5,
      scaledCenter.y + maxDim * scaleFactor * 1.0,
      scaledCenter.z + maxDim * scaleFactor * 1.5
    )
    controls.update()

    const gridHelper = new THREE.GridHelper(maxDim * scaleFactor * 4, 40, 0x888888, 0xcccccc)
    gridHelper.position.y = scaledBox.min.y - maxDim * scaleFactor * 0.05
    scene.add(gridHelper)

    setLoading(false)
    setIsFinilsh(true)

    function onWindowResize() {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      render.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onWindowResize, false)

    const animate = function () {
      requestAnimationFrame(animate)
      controls.update()
      render.render(scene, camera)
    }
    animate()
  }, [myWorker, canvasRef])

  useEffect(() => {
    if (!filePath || !myWorker.current) return
    myWorker.current.postMessage({
      filePath
    })
  }, [filePath, myWorker])

  useEffect(() => {
    const _work = new Worker()
    _work.onmessage = ({ data }) => {
      const geometry = data.data
      const Object3D = new THREE.Object3D()
      const group = new THREE.Group()
      for (const resultMesh of geometry.meshes) {
        const { mesh, edges } = BuildMesh(resultMesh, true)
        group.add(mesh)
        if (edges) group.add(edges)
      }
      Object3D.add(group)
      renderCanvas(Object3D)
    }
    myWorker.current = _work
  }, [])

  return (
    <div ref={canvasRef} className={styles.container}>
      {(!loading && !isFinilsh) && (
        <div className={styles.uploadOverlay}>
          <div className={styles.uploadCard}>
            <div className={styles.iconWrapper}>
              <FileAddOutlined className={styles.mainIcon} />
            </div>
            <Title level={2} className={styles.title}>
              STEP 3D Viewer
            </Title>
            <Paragraph className={styles.subtitle}>
              Upload and preview STEP/STP CAD models in your browser
            </Paragraph>
            <Dragger
              name="file"
              accept=".stp,.step"
              multiple={false}
              showUploadList={false}
              beforeUpload={beforeUpload}
              className={styles.dragger}
            >
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">Click or drag STEP file to this area</p>
              <p className="ant-upload-hint">
                Supports .stp / .step files up to 100MB
              </p>
            </Dragger>
            <div className={styles.features}>
              <div className={styles.featureItem}>
                <CloudUploadOutlined />
                <span>No server upload</span>
              </div>
              <div className={styles.featureItem}>
                <span>🔒</span>
                <span>100% Private</span>
              </div>
              <div className={styles.featureItem}>
                <span>⚡</span>
                <span>Web Worker</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {loading && (
        <div className={styles.loadingOverlay}>
          <Spin
            indicator={<LoadingOutlined spin style={{ fontSize: 48, color: '#1677ff' }} />}
            tip="Parsing STEP file..."
            size="large"
          >
            <div className={styles.loadingContent} />
          </Spin>
        </div>
      )}
    </div>
  )
}

export default App
