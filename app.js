       // --- 3D ENGINE VARIABLES ---
        let scene, camera, renderer, controls;
        let fans = []; 
        let fanGroups = []; 
        let buildObjects = {}; 
        let rgbLights = [];
        let chassisGroup = null;
        let videoElement, videoCanvas, videoContext, screenTexture;
        let performanceScore = 0;
        let lastFrameTime = 0;
        let frameDelay = 0;

        // --- EXTENDED COMPONENT DATA ---
        const PARTS = {
            Cabinet: [
                 { id: 'case1', name: 'Elite Open Frame Black', price: 12500, type: 'open', img: 'https://placehold.co/100x100/111/FFF?text=Open+Case' },
                 { id: 'case2', name: 'Arctic White Tower', price: 8500, type: 'tower', img: 'https://placehold.co/100x100/eee/333?text=White+Tower' },
                 { id: 'case3', name: 'Ant Esports Crystal Cube', price: 6500, type: 'cube', img: 'https://placehold.co/100x100/333/0FF?text=Cube+Case' },
                 { id: 'case4', name: 'Alien-X Futuristic', price: 15000, type: 'angular', img: 'https://placehold.co/100x100/444/F00?text=Alien+Case' }
            ],
            Motherboard: [
                { id: 'm1', name: 'ASUS ROG Strix B550', price: 18500, socket: 'AM4', memory: 'DDR4', color: 0x111111, img: 'https://placehold.co/100x100/111/FFF?text=B550+AM4' },
                { id: 'm2', name: 'MSI Z790 Godlike', price: 45000, socket: 'LGA1700', memory: 'DDR5', color: 0x222222, img: 'https://placehold.co/100x100/222/FFF?text=Z790+LGA1700' },
                { id: 'm3', name: 'Gigabyte B650 Aorus', price: 21000, socket: 'AM5', memory: 'DDR5', color: 0x333333, img: 'https://placehold.co/100x100/333/F00?text=B650+AM5' },
                { id: 'm4', name: 'ASUS Prime H610M', price: 7500, socket: 'LGA1700', memory: 'DDR4', color: 0x444444, img: 'https://placehold.co/100x100/444/FFF?text=H610+LGA1700' }
            ],
            CPU: [
                { id: 'c1', name: 'Intel Core i9-13900K', price: 54000, socket: 'LGA1700', perf: 95, img: 'https://placehold.co/100x100/0071c5/FFF?text=i9+13900K' },
                { id: 'c2', name: 'AMD Ryzen 9 7950X', price: 58000, socket: 'AM5', perf: 98, img: 'https://placehold.co/100x100/ed1c24/FFF?text=Ryzen+9+7950X' },
                { id: 'c3', name: 'AMD Ryzen 7 5800X3D', price: 32000, socket: 'AM4', perf: 80, img: 'https://placehold.co/100x100/ed1c24/FFF?text=Ryzen+7+5800X' },
                { id: 'c4', name: 'Intel Core i5-12400F', price: 10500, socket: 'LGA1700', perf: 50, img: 'https://placehold.co/100x100/0071c5/FFF?text=i5+12400F' },
                { id: 'c5', name: 'AMD Ryzen 5 7600X', price: 22000, socket: 'AM5', perf: 70, img: 'https://placehold.co/100x100/ed1c24/FFF?text=Ryzen+5+7600X' }
            ],
            RAM: [
                { id: 'r1', name: 'G.Skill Trident Z5 RGB (DDR5)', price: 15000, type: 'DDR5', img: 'https://placehold.co/100x100/333/FFF?text=DDR5+RGB' },
                { id: 'r2', name: 'Corsair Vengeance (DDR4)', price: 8000, type: 'DDR4', img: 'https://placehold.co/100x100/333/FFF?text=DDR4' },
                { id: 'r3', name: 'Kingston Fury Beast (DDR5)', price: 11000, type: 'DDR5', img: 'https://placehold.co/100x100/000/FFF?text=DDR5+Fury' },
                { id: 'r4', name: 'Adata XPG Spectrix (DDR4)', price: 6500, type: 'DDR4', img: 'https://placehold.co/100x100/555/F00?text=DDR4+RGB' }
            ],
            GPU: [
                { id: 'g1', name: 'NVIDIA RTX 4090', price: 160000, color: 0x333333, perf: 100, img: 'https://placehold.co/100x100/76b900/000?text=RTX+4090' },
                { id: 'g2', name: 'AMD Radeon RX 7900 XTX', price: 98000, color: 0x222222, perf: 90, img: 'https://placehold.co/100x100/ed1c24/FFF?text=RX+7900' },
                { id: 'g3', name: 'NVIDIA RTX 4070 Ti', price: 75000, color: 0x444444, perf: 70, img: 'https://placehold.co/100x100/76b900/FFF?text=RTX+4070Ti' },
                { id: 'g4', name: 'AMD Radeon RX 6600', price: 20000, color: 0x555555, perf: 30, img: 'https://placehold.co/100x100/ed1c24/000?text=RX+6600' }
            ],
            PSU: [
                { id: 'p1', name: 'Corsair RM1000e', price: 14000, img: 'https://placehold.co/100x100/222/FFF?text=1000W+Gold' },
                { id: 'p2', name: 'Deepcool PM750D', price: 6500, img: 'https://placehold.co/100x100/333/FFF?text=750W+Gold' },
                { id: 'p3', name: 'Cooler Master MWE 650', price: 4500, img: 'https://placehold.co/100x100/444/FFF?text=650W+Bronze' }
            ],
            Storage: [
                { id: 's1', name: 'Samsung 990 Pro 2TB', price: 16000, img: 'https://placehold.co/100x100/000/FFF?text=990+Pro' },
                { id: 's2', name: 'WD Blue SN570 1TB', price: 5000, img: 'https://placehold.co/100x100/00F/FFF?text=WD+Blue' }
            ],
            Cooling: [
                 { id: 'f1', name: 'RGB 120mm Fan Kit', price: 3500, type: 'fan', img: 'https://placehold.co/100x100/000/0FF?text=RGB+Fans' },
                 { id: 'f2', name: 'Deepcool LE520 AIO', price: 6000, type: 'aio', img: 'https://placehold.co/100x100/111/0FF?text=AIO+Cooler' }
            ],
            Monitor: [
                { id: 'mon1', name: 'LG Ultragear 27" 1080p', price: 18000, res: 'FHD', img: 'https://placehold.co/100x100/000/FFF?text=1080p+144Hz' },
                { id: 'mon2', name: 'Samsung Odyssey 2K', price: 28000, res: '2K', img: 'https://placehold.co/100x100/000/FFF?text=2K+Curved' },
                { id: 'mon3', name: 'BenQ Zowie 24" eSports', price: 14000, res: 'FHD', img: 'https://placehold.co/100x100/000/FFF?text=FHD+TN' }
            ]
        };
        const CATEGORIES = ['Cabinet', 'Motherboard', 'CPU', 'RAM', 'GPU', 'Storage', 'PSU', 'Cooling', 'Monitor'];
        
        let currentBuild = { Cabinet: PARTS.Cabinet[0], Motherboard: null, CPU: null, RAM: null, GPU: null, Storage: null, PSU: null, Cooling: null, Monitor: null };
        let activeCategory = 'Cabinet';

        // --- INIT ---
        window.onload = function() {
            videoElement = document.getElementById('gameplay-video');
            videoCanvas = document.getElementById('video-canvas');
            videoContext = videoCanvas.getContext('2d');
            
            initThreeJS();
            initUI();
            animate();
            document.getElementById('loader').style.display = 'none';
        };

        // --- SIDEBAR LOGIC ---
        function toggleSidebar() {
            const panel = document.getElementById('inventory-panel');
            const icon = document.getElementById('toggle-icon');
            const body = document.body;
            
            panel.classList.toggle('collapsed');
            body.classList.toggle('sidebar-closed');
            
            if (panel.classList.contains('collapsed')) {
                icon.classList.add('rotate-180');
            } else {
                icon.classList.remove('rotate-180');
            }
        }

        // --- THREE.JS SETUP ---
        function initThreeJS() {
            scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0x1a1a2e, 0.002); 

            // Camera Adjustment: Positioned to see both Case and Monitor clearly
            camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 40, 90); 

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;
            renderer.outputEncoding = THREE.sRGBEncoding; 
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            controls = new THREE.OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.maxPolarAngle = Math.PI / 2 + 0.1; 
            // Target the center between Monitor (Left) and Case (Right)
            controls.target.set(-5, 20, 0);

            // Lights
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); 
            scene.add(ambientLight);

            const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
            dirLight.position.set(50, 80, 50);
            dirLight.castShadow = true;
            dirLight.shadow.bias = -0.0001; 
            scene.add(dirLight);

            // Dynamic RGB
            const light1 = new THREE.PointLight(0x00f3ff, 0, 60);
            light1.position.set(15, 25, 15);
            scene.add(light1);
            rgbLights.push(light1);

            const light2 = new THREE.PointLight(0xbc13fe, 0, 60);
            light2.position.set(-5, 10, 15);
            scene.add(light2);
            rgbLights.push(light2);

            // Create Initial Case
            createCase(currentBuild.Cabinet);

            window.addEventListener('resize', onWindowResize, false);
            
            const canvas = document.getElementById('canvas-container');
            canvas.addEventListener('dragover', (e) => e.preventDefault());
            canvas.addEventListener('drop', handleDrop3D);
        }

        // --- GEOMETRY FACTORIES ---

        function createCase(caseData) {
            if (chassisGroup) scene.remove(chassisGroup);
            chassisGroup = new THREE.Group();

            const metalMat = new THREE.MeshPhysicalMaterial({ 
                color: 0x111111, metalness: 0.8, roughness: 0.3, clearcoat: 0.5
            });
            const glassMat = new THREE.MeshPhysicalMaterial({ 
                color: 0xffffff, metalness: 0, roughness: 0, transmission: 0.95, transparent: true, thickness: 0.5
            });

            // Adjusted Case Position: To the RIGHT of center (x = 15)
            // This leaves room on the LEFT for the Monitor
            const offsetX = 15;

            if (caseData.type === 'open') {
                const chassisGeo = new THREE.BoxGeometry(2, 40, 40);
                const chassis = new THREE.Mesh(chassisGeo, metalMat);
                chassis.position.set(-8 + offsetX, 20, 0); 
                chassis.receiveShadow = true;
                chassisGroup.add(chassis);

                const glassGeo = new THREE.BoxGeometry(1, 40, 40);
                const glass = new THREE.Mesh(glassGeo, glassMat);
                glass.position.set(12 + offsetX, 20, 0);
                chassisGroup.add(glass);

                const foot = new THREE.Mesh(new THREE.BoxGeometry(16, 2, 30), metalMat);
                foot.position.set(0 + offsetX, 1, 0);
                chassisGroup.add(foot);

            } else {
                // Tower Style (simplified for brevity)
                const back = new THREE.Mesh(new THREE.BoxGeometry(2, 45, 45), metalMat);
                back.position.set(-8 + offsetX, 22.5, 0);
                chassisGroup.add(back);

                const front = new THREE.Mesh(new THREE.BoxGeometry(20, 43, 1), metalMat);
                front.position.set(2 + offsetX, 22.5, 22);
                chassisGroup.add(front);

                const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(1, 43, 43), glassMat);
                sideGlass.position.set(12 + offsetX, 22.5, 0);
                chassisGroup.add(sideGlass);
            }

            scene.add(chassisGroup);
            currentBuild.Cabinet = caseData;
            
            // Re-render monitor if present
            if(currentBuild.Monitor) addMonitor(currentBuild.Monitor);
        }

        // ... [Fan creation code remains same] ...
        function createFan(x, y, z, rotY = 0, scale = 1) {
            const group = new THREE.Group();
            const frameGeo = new THREE.TorusGeometry(4, 0.5, 16, 32);
            const frameMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2, metalness: 0.5 });
            const frame = new THREE.Mesh(frameGeo, frameMat);
            group.add(frame);

            const hub = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.5, 16), new THREE.MeshStandardMaterial({ color: 0x222222 }));
            hub.rotation.x = Math.PI / 2;
            group.add(hub);

            const bladeGeo = new THREE.BoxGeometry(0.5, 3.5, 0.1);
            const bladeMat = new THREE.MeshPhysicalMaterial({ 
                color: 0xffffff, roughness: 0.3, metalness: 0.1, transmission: 0.6, thickness: 0.5, emissive: 0x000000, emissiveIntensity: 0
            }); 
            const bladeHub = new THREE.Group();
            
            for (let i = 0; i < 9; i++) {
                const blade = new THREE.Mesh(bladeGeo, bladeMat);
                const angle = (i / 9) * Math.PI * 2;
                blade.position.set(Math.cos(angle) * 2, Math.sin(angle) * 2, 0);
                blade.rotation.z = angle;
                blade.rotation.y = 0.3;
                bladeHub.add(blade);
            }
            group.add(bladeHub);
            fans.push(bladeHub);

            const rgbLight = new THREE.PointLight(0x000000, 0, 8, 2);
            rgbLight.position.set(0, 0, 0.5);
            group.add(rgbLight);
            
            group.userData = { light: rgbLight, bladeMat: bladeMat };
            fanGroups.push(group);

            group.position.set(x, y, z);
            group.rotation.y = rotY;
            group.scale.set(scale, scale, scale);
            scene.add(group);
            return group;
        }

        // --- COMPONENT LOGIC ---

        function addMonitor(data) {
            if (buildObjects.Monitor) scene.remove(buildObjects.Monitor);
            
            const group = new THREE.Group();
            
            const frameMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4 });
            const frame = new THREE.Mesh(new THREE.BoxGeometry(40, 24, 1), frameMat);
            frame.position.set(0, 12, 0);
            group.add(frame);

            const stand = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 10), frameMat);
            stand.position.set(0, 5, -2);
            group.add(stand);
            const base = new THREE.Mesh(new THREE.BoxGeometry(10, 1, 10), frameMat);
            base.position.set(0, 0, -2);
            group.add(base);

            // Use CanvasTexture for frame control (Lag Simulation)
            screenTexture = new THREE.CanvasTexture(videoCanvas);
            screenTexture.minFilter = THREE.LinearFilter;
            screenTexture.magFilter = THREE.LinearFilter;
            
            const screenGeo = new THREE.PlaneGeometry(38, 22);
            const screenMat = new THREE.MeshBasicMaterial({ map: screenTexture });
            const screen = new THREE.Mesh(screenGeo, screenMat);
            screen.position.set(0, 12, 0.51); 
            group.add(screen);

            // ADJUSTED MONITOR POSITION: LEFT SIDE (-35)
            // Faces slightly inwards (Rotation Y)
            group.position.set(-35, 0, 10);
            group.rotation.y = Math.PI / 6; 

            scene.add(group);
            buildObjects.Monitor = group;
            currentBuild.Monitor = data;
            
            calculatePerformance();
        }

        function calculatePerformance() {
            if (!currentBuild.CPU || !currentBuild.GPU) return;
            
            const totalScore = (currentBuild.CPU.perf || 0) + (currentBuild.GPU.perf || 0);
            const fpsCounter = document.getElementById('fps-counter');
            const fpsValue = document.getElementById('fps-value');
            const fpsLabel = document.getElementById('fps-label');
            
            if (isPowered()) {
                fpsCounter.classList.remove('hidden');
                
                if (totalScore > 150) {
                    frameDelay = 0; // Smooth
                    fpsValue.innerText = "120+ FPS";
                    fpsValue.className = "text-2xl font-black text-green-500 tracking-tighter";
                    fpsLabel.innerText = "Ultra Smooth - 4K Ready";
                } else if (totalScore > 100) {
                    frameDelay = 66; // ~15 FPS Visual update (Choppy but watchable)
                    fpsValue.innerText = "60 FPS";
                    fpsValue.className = "text-2xl font-black text-yellow-400 tracking-tighter";
                    fpsLabel.innerText = "Playable - 1080p Ultra";
                } else {
                    frameDelay = 300; // ~3 FPS Visual update (Hard Lag)
                    fpsValue.innerText = "25 FPS";
                    fpsValue.className = "text-2xl font-black text-red-500 tracking-tighter";
                    fpsLabel.innerText = "Laggy - Low Settings";
                }
            }
        }

        // Note: Component logic uses "offsetX = 15" for shifting PC parts to the right
        const offsetX = 15;

        function addMotherboard(data) {
            if (buildObjects.Motherboard) scene.remove(buildObjects.Motherboard);
            const group = new THREE.Group();
            const board = new THREE.Mesh(new THREE.BoxGeometry(1, 30, 24), new THREE.MeshStandardMaterial({ color: data.color || 0x111111, roughness: 0.8 }));
            group.add(board);
            const vrm = new THREE.Mesh(new THREE.BoxGeometry(2, 25, 4), new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8 }));
            vrm.position.set(1, 0, -8);
            group.add(vrm);
            
            // Adjusted position: Shifted Right
            group.position.set(-6.5 + offsetX, 20, 0); 
            scene.add(group);
            buildObjects.Motherboard = group;
            currentBuild.Motherboard = data;
        }
        function addGPU(data) {
            if (!currentBuild.Motherboard) { showToast("Install Motherboard First!", true); return; }
            if (buildObjects.GPU) scene.remove(buildObjects.GPU);
            const group = new THREE.Group();
            const body = new THREE.Mesh(new THREE.BoxGeometry(20, 2, 9), new THREE.MeshStandardMaterial({ color: data.color, metalness: 0.6 }));
            group.add(body);
            for(let i=0; i<3; i++) {
                const fanGroup = createFan(0,0,0, 0, 0.5);
                scene.remove(fanGroup); fanGroup.rotation.x = Math.PI / 2; fanGroup.position.set(-7 + (i*7), -1.1, 0); group.add(fanGroup);
            }
            const accent = data.name.includes('NVIDIA') ? 0x00ff00 : 0xff0000;
            const logo = new THREE.Mesh(new THREE.BoxGeometry(8, 0.1, 0.5), new THREE.MeshBasicMaterial({ color: accent }));
            logo.position.set(0, 1.05, 4);
            group.add(logo);
            
            // Adjusted position: Shifted Right
            group.position.set(2 + offsetX, 15, 6); group.rotation.set(0, 0, Math.PI/2); 
            scene.add(group);
            buildObjects.GPU = group;
            currentBuild.GPU = data;
            calculatePerformance();
        }
        // ... [Similar offset application for other components] ...
        function addCPU(data) {
            if (!currentBuild.Motherboard) { showToast("Install Motherboard First!", true); return; }
            const cpu = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4, 4), new THREE.MeshStandardMaterial({ color: 0xcccccc }));
            cpu.position.set(-5.5 + offsetX, 25, 0);
            scene.add(cpu);
            buildObjects.CPU = cpu;
            currentBuild.CPU = data;
            calculatePerformance();
        }
        function addRAM(data) {
            if (!currentBuild.Motherboard) { showToast("Install Motherboard First!", true); return; }
            const group = new THREE.Group();
            for(let i=0; i<4; i++) {
                const stick = new THREE.Mesh(new THREE.BoxGeometry(0.5, 8, 0.5), new THREE.MeshStandardMaterial({ color: 0x111111 }));
                const light = new THREE.Mesh(new THREE.BoxGeometry(0.6, 8, 0.1), new THREE.MeshBasicMaterial({ color: 0xff00ff }));
                light.position.x = 0.1; stick.add(light); stick.position.set(0, 0, (i*1.5) - 3); group.add(stick);
            }
            group.position.set(-4 + offsetX, 25, 6);
            scene.add(group);
            buildObjects.RAM = group;
            currentBuild.RAM = data;
        }
        function addPSU(data) {
            const psu = new THREE.Mesh(new THREE.BoxGeometry(10, 8, 10), new THREE.MeshStandardMaterial({ color: 0x111111 }));
            psu.position.set(-8 + offsetX, 6, 0);
            scene.add(psu);
            buildObjects.PSU = psu;
            currentBuild.PSU = data;
        }
        function addStorage(data) {
             if (!currentBuild.Motherboard) { showToast("Install Motherboard First!", true); return; }
             showToast("Storage Installed", false);
             currentBuild.Storage = data;
        }
        function addExtraFans(data) {
            if (!buildObjects.ExtraFans) buildObjects.ExtraFans = new THREE.Group();
            const xPos = currentBuild.Cabinet.type === 'open' ? -6 + offsetX : 10 + offsetX;
            const isAIO = data.type === 'aio';
            for(let i=0; i< (isAIO ? 2 : 3); i++) {
                const f = createFan(xPos, 10 + (i*10), 18, 0);
                f.rotation.y = currentBuild.Cabinet.type === 'open' ? Math.PI/2 : 0;
                if(currentBuild.Cabinet.type !== 'open') f.position.set(0 + offsetX, 10 + (i*10), 20); 
                buildObjects.ExtraFans.add(f);
            }
            if (isAIO) {
                const rad = new THREE.Mesh(new THREE.BoxGeometry(4, 25, 2), new THREE.MeshStandardMaterial({color: 0x111111}));
                rad.position.set(xPos, 20, 18);
                if(currentBuild.Cabinet.type !== 'open') rad.position.set(0 + offsetX, 20, 18);
                buildObjects.ExtraFans.add(rad);
            }
            scene.add(buildObjects.ExtraFans);
            currentBuild.Cooling = data;
            showToast(isAIO ? "AIO Installed" : "RGB Fans Installed", false);
        }

        // --- ANIMATION LOOP ---
        let lastUpdate = 0;

        function animate() {
            requestAnimationFrame(animate);
            controls.update();
            const now = Date.now();
            const time = now * 0.0005; 
            const powered = isPowered();

            // Video Management
            if (powered && videoElement.paused) {
                videoElement.play();
            } else if (!powered && !videoElement.paused) {
                videoElement.pause();
                videoContext.clearRect(0,0, videoCanvas.width, videoCanvas.height); // Clear screen
                if(screenTexture) screenTexture.needsUpdate = true;
            }

            // LAG SIMULATION: Only draw frame to canvas if enough time passed (frameDelay)
            if (powered && screenTexture && (now - lastUpdate > frameDelay)) {
                videoContext.drawImage(videoElement, 0, 0, videoCanvas.width, videoCanvas.height);
                screenTexture.needsUpdate = true;
                lastUpdate = now;
            }

            fans.forEach(fanBladeHub => { if(fanBladeHub) fanBladeHub.rotation.z -= 0.15; });

            fanGroups.forEach((fanGroup, i) => {
                if (!powered) {
                    fanGroup.userData.light.intensity = 0;
                    fanGroup.userData.bladeMat.emissiveIntensity = 0;
                    return;
                }
                const hue = (time + i * 0.1) % 1;
                const color = new THREE.Color().setHSL(hue, 1, 0.5);
                fanGroup.userData.light.color.copy(color);
                fanGroup.userData.light.intensity = 3; 
                fanGroup.userData.bladeMat.color.copy(color);
                fanGroup.userData.bladeMat.emissive.copy(color);
                fanGroup.userData.bladeMat.emissiveIntensity = 0.8;
            });

            rgbLights.forEach((light, i) => {
                light.intensity = powered ? 1.5 + Math.sin(time + i) : 0;
                light.color.setHSL((time * 0.1 + i * 0.5) % 1, 0.8, 0.5);
            });

            renderer.render(scene, camera);
        }
        
        function onWindowResize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        // --- UI & INTERACTION ---

        function initUI() {
            renderFilters();
            renderInventory('Cabinet'); 
            updatePrice();
        }

        function renderFilters() {
            const container = document.getElementById('filters');
            container.innerHTML = CATEGORIES.map(cat => `
                <button onclick="renderInventory('${cat}')" 
                class="px-3 py-1 text-xs font-bold rounded bg-gray-700 hover:bg-blue-600 border border-gray-600 transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-blue-500 ${activeCategory === cat ? 'bg-blue-600' : ''}">
                    ${cat}
                </button>
            `).join('');
        }

        function getCompatibilityStatus(part) {
            if (!currentBuild.Motherboard) {
                if (part.category === 'CPU' || part.category === 'RAM') return 'neutral';
                return 'compatible';
            }
            if (part.category === 'CPU') return part.socket === currentBuild.Motherboard.socket ? 'compatible' : 'incompatible';
            if (part.category === 'RAM') return part.type === currentBuild.Motherboard.memory ? 'compatible' : 'incompatible';
            return 'compatible';
        }

        function renderInventory(cat) {
            activeCategory = cat;
            const buttons = document.querySelectorAll('#filters button');
            buttons.forEach(btn => {
                if (btn.innerText === cat) btn.classList.add('bg-blue-600');
                else btn.classList.remove('bg-blue-600');
            });

            const list = document.getElementById('inventory-list');
            list.innerHTML = '';
            
            PARTS[cat].forEach(part => {
                const status = getCompatibilityStatus({ ...part, category: cat });
                let statusClass = '', badgeHtml = '';

                if (status === 'compatible') {
                    statusClass = 'compatible';
                    if (cat === 'CPU' || cat === 'RAM') badgeHtml = `<span class="compat-badge badge-green">Compatible</span>`;
                } else if (status === 'incompatible') {
                    statusClass = 'incompatible';
                    badgeHtml = `<span class="compat-badge badge-red">Incompatible</span>`;
                }

                const el = document.createElement('div');
                el.className = `part-card p-2 rounded flex items-center gap-3 ${statusClass}`;
                
                if (status !== 'incompatible') {
                    el.draggable = true;
                    el.dataset.json = JSON.stringify({ ...part, category: cat });
                    el.ondragstart = (e) => e.dataTransfer.setData('text/plain', el.dataset.json);
                }

                el.innerHTML = `
                    <img src="${part.img}" class="part-thumb" alt="${part.name}">
                    <div class="flex-1">
                        <div class="font-bold text-sm text-gray-200 leading-tight">${part.name}</div>
                        <div class="text-xs text-gray-500 mt-1">${cat}</div>
                    </div>
                    <div class="text-right">
                        <div class="text-green-400 font-mono text-xs font-bold whitespace-nowrap">₹${part.price.toLocaleString()}</div>
                    </div>
                    ${badgeHtml}
                `;
                list.appendChild(el);
            });
        }

        function handleDrop3D(e) {
            e.preventDefault();
            let data;
            try { data = JSON.parse(e.dataTransfer.getData('text/plain')); } catch (err) { return; }
            
            if (getCompatibilityStatus(data) === 'incompatible') {
                showToast("Incompatible Component!", true);
                return;
            }

            switch(data.category) {
                case 'Cabinet': createCase(data); break;
                case 'Motherboard': 
                    addMotherboard(data); 
                    renderInventory(activeCategory);
                    break;
                case 'GPU': addGPU(data); break;
                case 'CPU': addCPU(data); break;
                case 'RAM': addRAM(data); break;
                case 'PSU': addPSU(data); break;
                case 'Storage': addStorage(data); break;
                case 'Cooling': addExtraFans(data); break;
                case 'Monitor': addMonitor(data); break;
            }
            updatePrice();
            checkCompletion();
            calculatePerformance();
        }

        function updatePrice() {
            const total = Object.values(currentBuild).reduce((sum, p) => sum + (p ? p.price : 0), 0);
            document.getElementById('total-price').innerText = `${total.toLocaleString()}`;
        }

        function checkCompletion() {
            const essential = ['Cabinet', 'Motherboard', 'CPU', 'RAM', 'PSU'];
            const isComplete = essential.every(key => currentBuild[key] !== null);
            if(isComplete) document.getElementById('compat-status').classList.remove('hidden');
        }

        function isPowered() {
            return currentBuild.Motherboard && currentBuild.PSU;
        }

        function showToast(msg, error) {
            const t = document.getElementById('toast');
            t.innerText = msg;
            t.style.borderColor = error ? '#ef4444' : '#10b981';
            t.style.color = error ? '#fca5a5' : '#6ee7b7';
            t.style.opacity = 1;
            setTimeout(() => t.style.opacity = 0, 3000);
        }
   