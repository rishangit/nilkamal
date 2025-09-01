import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Box, CircularProgress, Typography } from '@mui/material';

interface ThreeJSViewerProps {
  objUrl: string;
  width?: number;
  height?: number;
  onLoad?: () => void;
  onError?: (error: string) => void;
  color?: string;
}

const ThreeJSViewer: React.FC<ThreeJSViewerProps> = ({
  objUrl,
  width = 600,
  height = 400,
  onLoad,
  onError,
  color = '#888888'
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const objectRef = useRef<THREE.Group | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Function to update material color
  const updateMaterialColor = (newColor: string) => {
    if (objectRef.current) {
      objectRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach(mat => {
              if (mat instanceof THREE.MeshPhongMaterial) {
                mat.color.set(newColor);
              }
            });
          } else if (child.material instanceof THREE.MeshPhongMaterial) {
            child.material.color.set(newColor);
          }
        }
      });
    }
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    mountRef.current.appendChild(renderer.domElement);

    // Add OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // Add smooth damping
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 1;
    controls.maxDistance = 50;
    controls.maxPolarAngle = Math.PI;
    controlsRef.current = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.5);
    pointLight.position.set(-10, -10, -5);
    scene.add(pointLight);

    // Grid helper
    const gridHelper = new THREE.GridHelper(10, 10);
    scene.add(gridHelper);

    // Load OBJ file
    const loader = new OBJLoader();
    setIsLoading(true);
    setError(null);

    loader.load(
      objUrl,
      (object) => {
        // Center the object
        const box = new THREE.Box3().setFromObject(object);
        const center = box.getCenter(new THREE.Vector3());
        object.position.sub(center);

        // Scale the object to fit in view
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 3 / maxDim;
        object.scale.setScalar(scale);

        // Add material to all meshes
        const material = new THREE.MeshPhongMaterial({
          color: color,
          shininess: 30,
          transparent: true,
          opacity: 0.9
        });

        object.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = material;
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        objectRef.current = object;
        scene.add(object);
        setIsLoading(false);
        onLoad?.();
      },
      (progress) => {
        console.log('Loading progress:', (progress.loaded / progress.total) * 100, '%');
      },
      (error) => {
        console.error('Error loading OBJ file:', error);
        setError('Failed to load 3D model');
        setIsLoading(false);
        onError?.(error instanceof Error ? error.message : 'Unknown error');
      }
    );

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Update controls
      if (controlsRef.current) {
        controlsRef.current.update();
      }
      
      renderer.render(scene, camera);
    };
    animate();

    // Update material color when color prop changes
    updateMaterialColor(color);

    // Handle window resize
    const handleResize = () => {
      if (camera && renderer) {
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      
      if (controlsRef.current) {
        controlsRef.current.dispose();
      }
      
      if (renderer && mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      if (renderer) {
        renderer.dispose();
      }
    };
  }, [objUrl, width, height, onLoad, onError, color]);

  return (
    <Box className="relative">
      {isLoading && (
        <Box className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
          <Box className="text-center">
            <CircularProgress size={40} />
            <Typography variant="body2" className="mt-2 text-gray-600">
              Loading 3D Model...
            </Typography>
          </Box>
        </Box>
      )}
      
      {error && (
        <Box className="absolute inset-0 flex items-center justify-center bg-red-50 rounded-lg">
          <Typography variant="body2" className="text-red-600">
            {error}
          </Typography>
        </Box>
      )}
      
      <div 
        ref={mountRef} 
        className="rounded-lg overflow-hidden border border-gray-200"
        style={{ width, height }}
      />
    </Box>
  );
};

export default ThreeJSViewer;
