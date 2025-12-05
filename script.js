// تأكد من تحميل Three.js قبل تشغيل هذا السكريبت
document.addEventListener('DOMContentLoaded', () => {
    // 1. إعداد المشهد، الكاميرا، والعارض
    const scene = new THREE.Scene();
    // إضافة لون خلفية للمشهد (أسود نقي)
    scene.background = new THREE.Color(0x0a0a2a);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('hologramCanvas'), antialias: true });

    // التأكد من أن العارض يملأ الحاوية بشكل صحيح
    const container = document.querySelector('.hologram-container');
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // 2. إضافة كائن (هنا مكعب بسيط)
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    // مادة شبكية لخلق تأثير "السلكي" (Wireframe) المشابه للهولوجرام
    const material = new THREE.MeshBasicMaterial({
        color: 0x00ffff,
        wireframe: true, // يجعلها تبدو كشبكة سلكية
        transparent: true,
        opacity: 0.9
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    // 3. إضافة بعض الإضاءة (رغم أن الـ MeshBasicMaterial لا يتأثر بالإضاءة، يمكن تعديلها لاحقاً)
    const ambientLight = new THREE.AmbientLight(0x404040); // ضوء خافت
    scene.add(ambientLight);

    camera.position.z = 3;

    // 4. دالة التحريك (Animation Loop)
    function animate() {
        requestAnimationFrame(animate);

        // تدوير المكعب
        cube.rotation.x += 0.005;
        cube.rotation.y += 0.01;

        renderer.render(scene, camera);
    }

    // 5. التعامل مع تغيير حجم النافذة
    window.addEventListener('resize', () => {
        const currentContainer = document.querySelector('.hologram-container');
        renderer.setSize(currentContainer.clientWidth, currentContainer.clientHeight);
        camera.aspect = currentContainer.clientWidth / currentContainer.clientHeight;
        camera.updateProjectionMatrix();
    });

    animate();
});
