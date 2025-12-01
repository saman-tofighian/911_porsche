import { OrbitControls, Stage, useGLTF } from '@react-three/drei';
import { useEffect } from 'react';

export default function Model({ color }) {
  const Car_Model = useGLTF('./porsche_911.glb');

  useEffect(() => {
    if (!Car_Model) return;

    Car_Model.scene.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        const mat = obj.material;

        // چاپ برای پیدا کردن اسم بدنه
        console.log('Mesh:', obj.name, 'Material:', mat.name);

        // تشخیص اسم بخش‌های بدنه
        const isBody =
          obj.name.toLowerCase().includes('body') ||
          obj.name.toLowerCase().includes('carpaint') ||
          mat.name.toLowerCase().includes('body') ||
          mat.name.toLowerCase().includes('carpaint') ||
          mat.name.toLowerCase().includes('paint');

        if (isBody) {
          // اگر تکسچر دارد حذف شود
          if (mat.map) {
            mat.map = null;
          }

          // اگر clearcoat دارد (ماشین‌ها اکثراً دارند)
          if ('clearcoat' in mat) mat.clearcoat = 1.0;

          // تغییر رنگ اصلی
          mat.color.set(color);

          // برای ری‌فرش متریال
          mat.needsUpdate = true;
        }
      }
    });
  }, [Car_Model, color]);

  return (
    <>
      <OrbitControls />
      <Stage>
        <primitive object={Car_Model.scene} />
      </Stage>
    </>
  );
}
