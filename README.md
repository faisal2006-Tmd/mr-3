# MR SHOOTS
npm install && npm run dev
Put compressed MP4s (H.264, 1080p/720p) in public/media using the names in src/data.ts. Missing videos fall back to a dark red gradient.
To use a real GLB camera: add public/camera.glb and swap the procedural Rig in src/components/Camera3D.tsx for useGLTF('/camera.glb').
