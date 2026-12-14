if (!window.THREE) {
    document.getElementById("loading").textContent = "Не удалось загрузить Three.js. Проверь интернет и обнови страницу.";
} else {
    try {
        function $(id) {
            return document.getElementById(id);
        }
        const SEAS = [{ name: 'Первое море', min: 1, max: 699 }, { name: 'Второе море', min: 700, max: 1499 }, { name: 'Третье море', min: 1500, max: 2800 }];
        const MAX_LEVEL = 2800;
        const weaponDamage = {'Кулаки':25,'Катана':35,'Сабля':45,'Двойной клинок':95,'Кристальный меч':220,'Клинок дракона':450};
        const bossNames = ['','Капитан Бури','Лесной титан','Повелитель песка','Ледяной король','Владыка лавы','Адмирал','Морской рыцарь','Кристальный гигант','Король духов','Небесный генерал','Хранитель порта','Титан','Драконий страж','Император драконов'];
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x91d5ff);
        scene.fog = new THREE.Fog(0x91d5ff, 120, 420);
        const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, .1, 800);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.setSize(innerWidth, innerHeight);
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
        document.body.appendChild(renderer.domElement);
        scene.add(new THREE.HemisphereLight(0xffffff, 0x65774a, 2));
        const sun = new THREE.DirectionalLight(0xfff1d0, 2);
        sun.position.set(20, 40, 15);
        scene.add(sun);
        sun.castShadow = true;
        sun.shadow.mapSize.set(1024, 1024);
        sun.shadow.camera.left = -35;
        sun.shadow.camera.right = 35;
        sun.shadow.camera.top = 35;
        sun.shadow.camera.bottom = -35;
        scene.add(sun.target);
        function mesh(geo, color, x, y, z, parent = scene) {
            const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color }));
            m.position.set(x, y, z);
            parent.add(m);
            m.castShadow = !(geo.type === 'PlaneGeometry');
            m.receiveShadow = true;
            return m;
        }
        function box(w, h, d, c, x, y, z, p) {
            return mesh(new THREE.BoxGeometry(w, h, d), c, x, y, z, p);
        }
        const ocean = mesh(new THREE.PlaneGeometry(12000, 12000, 120, 120), 0x168dc6, 0, -1.2, 0);
        ocean.rotation.x = -Math.PI / 2;
        ocean.material.roughness = .32;
        ocean.material.metalness = .15;
        const wavePositions = ocean.geometry.attributes.position;
        let waveFrame = 0;
        mesh(new THREE.CylinderGeometry(67, 70, 2, 64), 0xe6c47d, 0, -1, 0);
        mesh(new THREE.CylinderGeometry(60, 60, .12, 64), 0x75b64c, 0, .01, 0);
        for (let i = 0; i < 22; i++) {
            const a = i * 2.399, r = 25 + i % 8;
            const x = Math.cos(a) * r, z = Math.sin(a) * r;
            mesh(new THREE.CylinderGeometry(.25, .45, 5, 8), 0x895332, x, 2.5, z);
            mesh(new THREE.IcosahedronGeometry(2.5, 1), 0x287e38, x, 5.2, z);
        }
        for (let i = 0; i < 3; i++) {
            let x = -17 + i * 8;
            box(5, 4, 5, 0xe8bb83, x, 2, -18);
            let roof = mesh(new THREE.ConeGeometry(4.2, 2.5, 4), 0x9e4834, x, 5, -18);
            roof.rotation.y = Math.PI / 4;
        }
        function person(color) {
            const g = new THREE.Group();
            scene.add(g);
            box(.9, 1, .55, color, 0, 1.25, 0, g);
            const head = box(.65, .65, .65, 0xf1bf8c, 0, 2.08, 0, g);
            box(.69, .18, .69, 0x30251e, 0, .28, 0, head);
            for (const x of [-.15, .15]) {
                box(.16, .12, .025, 0xffffff, x, .04, .335, head);
                box(.07, .09, .03, 0x182331, x, .04, .35, head);
            }
            box(.19, .045, .025, 0x773d32, 0, -.15, .335, head);
            const limbs = [];
            for (const x of [-.25, .25]) {
                const leg = new THREE.Group();
                leg.position.set(x, .82, 0);
                g.add(leg);
                box(.35, .72, .4, 0x28364e, 0, -.36, 0, leg);
                box(.38, .16, .55, 0x172333, 0, -.73, .07, leg);
                limbs.push(leg);
            }
            for (const x of [-.65, .65]) {
                const arm = new THREE.Group();
                arm.position.set(x, 1.65, 0);
                g.add(arm);
                box(.32, .55, .36, color, 0, -.25, 0, arm);
                box(.32, .34, .36, 0xf1bf8c, 0, -.68, 0, arm);
                limbs.push(arm);
            }
            g.userData.limbs = limbs;
            return g;
        }
        const player = person(0x2876e8);
        player.position.set(0, .08, 10);
        const sword = new THREE.Group();
        player.userData.limbs[3].add(sword);
        sword.position.set(0, -.75, .25);
        box(.12, .35, .12, 0x35251d, 0, 0, 0, sword);
        box(.45, .08, .18, 0xd9ad45, 0, .22, 0, sword);
        const blade = box(.12, 1.45, .07, 0xdde9f5, 0, .98, 0, sword);
        const secondBlade = sword.clone();
        player.userData.limbs[2].add(secondBlade);
        secondBlade.visible = false;
        // Формы фруктов: отдельные модели поверх персонажа.
        const forms = new THREE.Group();
        player.add(forms);
        const dragon = new THREE.Group();
        const fox = new THREE.Group();
        forms.add(dragon, fox);
        for (let i = 0; i < 9; i++) {
            const tail = mesh(new THREE.ConeGeometry(.35, 2.5, 8), 0x42baff, (i-4)*.35, 1.3, -1, fox);
            tail.rotation.x = -1.1;
            tail.rotation.z = (i-4)*.22;
        }
        for (const side of [-1, 1]) {
            const wing = mesh(new THREE.ConeGeometry(1.4, 3.8, 3), 0x287c39, side*1.8, 2.1, -.35, dragon);
            wing.rotation.z = -side*1.1;
            const horn = mesh(new THREE.ConeGeometry(.15, .7, 8), 0xffd879, side*.28, 2.7, 0, dragon);
            horn.rotation.z = -side*.25;
            const ear = mesh(new THREE.ConeGeometry(.23, .65, 4), 0x42baff, side*.27, 2.65, 0, fox);
        }
        // Отдельное тело дракона, а не костюм человека.
        dragon.clear();
        const humanParts = player.children.filter(part => part !== forms);
        // Внешние признаки рас, нарастающие с каждой эволюцией.
        const raceLook = new THREE.Group();
        player.add(raceLook);
        const racePieces = [];
        function racePart(race, stage, geometry, color, x,y,z, rx=0, rz=0) {
            const part = mesh(geometry,color,x,y,z,raceLook);
            part.rotation.set(rx,0,rz);
            racePieces.push({race,stage,part});
            return part;
        }
        const cone = (r,h) => new THREE.ConeGeometry(r,h,12);
        const sphere = r => new THREE.SphereGeometry(r,12,10);
        racePart('Акула',1,sphere(.32),0x537f9e,0,2.02,.38).scale.set(1,.55,1.5);
        racePart('Акула',1,cone(.28,.65),0x537f9e,0,1.65,-.42,-.5);
        for (const side of [-1,1]) {
            for(let i=0;i<3;i++) racePart('Акула',2,new THREE.BoxGeometry(.035,.17,.055),0x233f55,side*.34,2.0-i*.06,.05+i*.09);
            racePart('Кролик',1,sphere(.18),0xe9d7c7,side*.22,2.65,0).scale.set(.7,2.8,.7);
            racePart('Кролик',2,sphere(.13),0xf29aaa,side*.22,2.68,.12).scale.set(.55,2.4,.35);
            racePart('Кролик',3,sphere(.24),0xe9d7c7,side*.28,.22,.15).scale.set(1,.65,1.5);
            racePart('Ангел',1,sphere(.35),0xffffff,side*.58,1.65,-.38,0,side*.65).scale.set(.55,1.6,.35);
            racePart('Ангел',2,sphere(.42),0xfff1cf,side*.9,1.85,-.4,0,side*.75).scale.set(.55,1.9,.35);
            racePart('Ангел',4,sphere(.45),0xffe2a0,side*1.25,1.4,-.48,0,side*1.1).scale.set(.55,2,.35);
            racePart('Человек',2,sphere(.19),0xb94536,side*.67,1.65,0);
            racePart('Человек',3,sphere(.24),0xff7548,side*.68,1.42,0);
        }
        racePart('Акула',3,cone(.45,1.2),0x426b91,0,1.65,-.68,-.65);
        const sharkTail = racePart('Акула',4,cone(.25,1.4),0x537f9e,0,.9,-.95,-Math.PI/2);
        racePart('Акула',4,new THREE.BoxGeometry(.22,.85,.15),0x426b91,0,.9,-1.65,0,.35);
        racePart('Кролик',2,sphere(.25),0xffffff,0,.95,-.4);
        racePart('Кролик',4,new THREE.TorusGeometry(.65,.045,8,32),0x9cffb0,0,.15,0,Math.PI/2);
        racePart('Ангел',3,new THREE.TorusGeometry(.43,.055,10,32),0xffdc65,0,2.65,0,Math.PI/2);
        racePart('Человек',4,new THREE.TorusGeometry(.8,.06,8,32),0xff5533,0,1.2,0,Math.PI/2);
        function updateRaceLook(fullBody,time) {
            raceLook.visible = !fullBody;
            for (const item of racePieces) item.part.visible = item.race === state.race && item.stage <= state.raceStage;
            sharkTail.rotation.z = Math.sin(time*5)*.25;
        }
        const dragonTail = [];
        mesh(new THREE.SphereGeometry(1, 16, 12), 0x287c39, 0, 1.5, 0, dragon).scale.set(.8, .8, 1.8);
        mesh(new THREE.SphereGeometry(.65, 16, 12), 0x43994c, 0, 2.2, 1.7, dragon);
        box(.85, .42, 1.1, 0x43994c, 0, 1.95, 2.2, dragon);
        const dragonWings = [];
        for (const side of [-1, 1]) {
            mesh(new THREE.SphereGeometry(.12, 8, 8), 0xffcc22, side*.48, 2.35, 2.03, dragon);
            mesh(new THREE.ConeGeometry(.18, .85, 8), 0xffe2a0, side*.35, 2.9, 1.5, dragon);
            const wing = new THREE.Group();
            wing.position.set(side*.65, 1.9, 0);
            dragon.add(wing);
            const shape = new THREE.Shape();
            shape.moveTo(0, 0);
            shape.lineTo(side*3.5, 1.4);
            shape.lineTo(side*2.7, -.9);
            shape.lineTo(side*1.5, -.4);
            shape.lineTo(0, -1);
            shape.closePath();
            const membrane = mesh(new THREE.ShapeGeometry(shape), 0x245b36, 0, 0, 0, wing);
            membrane.material.side = THREE.DoubleSide;
            dragonWings.push(wing);
            for (const z of [-.9, .9]) {
                box(.35, .8, .45, 0x287c39, side*.65, .75, z, dragon);
            }
        }
        for (let i = 0; i < 9; i++) {
            const segment = mesh(new THREE.SphereGeometry(.55-i*.045, 10, 8), 0x287c39, 0, 1.4, -1.4-i*.48, dragon);
            dragonTail.push(segment);
        }
        // Отдельные низкополигональные тела трансформаций.
        const beastForms = {};
        const formLegs = [];
        function orb(g,c,x,y,z,a,b,d) {
            const m = mesh(new THREE.SphereGeometry(1,12,8),c,x,y,z,g);
            m.scale.set(a,b,d);
            return m;
        }
        function animal(name,c,kind) {
            const g = new THREE.Group();
            forms.add(g);
            beastForms[name] = g;
            orb(g,c,0,1.5,0,.9,.85,1.65);
            orb(g,c,0,2,1.5,.7,.7,.8);
            for (const side of [-1,1]) {
                orb(g,0xffe77a,side*.4,2.2,2.02,.13,.13,.13);
                for (const z of [-1,1]) {
                    const leg = new THREE.Group();
                    leg.position.set(side*.65,1.3,z);
                    g.add(leg);
                    box(.45,1.2,.5,c,0,-.6,0,leg);
                    formLegs.push(leg);
                }
                if(kind==='mammoth') {
                    orb(g,c,side*.85,2,1.4,.55,.8,.2);
                    const tusk=mesh(new THREE.ConeGeometry(.18,1.4,8),0xffefcf,side*.5,1.4,2.3,g);
                    tusk.rotation.x=1.2;
                } else {
                    mesh(new THREE.ConeGeometry(.27,.7,5),c,side*.4,2.75,1.5,g);
                }
            }
            if(kind==='mammoth') orb(g,c,0,1.15,2.15,.25,1,.3);
            if(kind==='fox') {
                for(let i=0;i<9;i++) {
                    const t=orb(g,c,(i-4)*.48,1.65,-2,.24,.3,1.5);
                    t.rotation.y=(i-4)*.22;
                    t.rotation.x=.45;
                }
            } else {
                orb(g,c,0,1.5,-2,.22,.22,1.2);
            }
            if(kind==='tiger') for(let i=0;i<5;i++) box(1.65,.12,.14,0x26212a,0,2.05,-1+i*.48,g);
            if(kind==='rex') {
                g.scale.set(1,1.45,1);
                orb(g,c,0,2.65,1.7,.75,.55,1.05);
                for(let i=0;i<6;i++) mesh(new THREE.ConeGeometry(.18,.45,4),0xffffff,(i-2.5)*.22,2.15,2.25,g);
            }
            return g;
        }
        animal('Кицунэ',0x318cff,'fox');
        animal('Мамонт',0x79553b,'mammoth');
        animal('Тигр',0xe68b23,'tiger');
        animal('Леопард',0xd8a13c,'tiger');
        animal('Тираннозавр',0x668c38,'rex');
        for(const [name,c] of [['Йети',0xe0f5ff],['Газ',0x66dca3],['Веном',0x8129bc],['Феникс',0x24d9ff]]) {
            const g=new THREE.Group();
            forms.add(g);
            beastForms[name]=g;
            orb(g,c,0,1.7,0,.95,1.2,.85);
            orb(g,c,0,3,0,.65,.65,.65);
            for(const side of [-1,1]) {
                orb(g,c,side*1.1,1.8,0,.5,1,.5);
                orb(g,c,side*.5,.65,0,.45,.65,.5);
                if(name==='Веном') orb(g,c,side*1.1,3,0,.65,.7,.65);
                if(name==='Феникс') {
                    for(let i=0;i<5;i++) {
                        const w=orb(g,i%2?0xffb72b:c,side*(1+i*.48),2.3-i*.12,-.2,.7,.15,.35);
                        w.rotation.z=side*.25;
                    }
                }
                orb(g,0xffe77a,side*.23,3.1,.58,.12,.12,.12);
            }
            if(name==='Газ') for(let i=0;i<8;i++) orb(g,c,Math.sin(i)*1.2,1+ i*.22,Math.cos(i)*.8,.65,.65,.65);
        }
        const armorForms={ 'Будда':0xffcc44,'Алмаз':0x88eaff,'Резина':0xf26345,'Боль':0xe44b62,'Магнит':0x7b8da8 };
        for(const [name,c] of Object.entries(armorForms)) {
            const g=new THREE.Group();
            forms.add(g);
            beastForms[name]=g;
            box(1.05,.85,.65,c,0,1.35,0,g);
            for(const side of [-1,1]) orb(g,c,side*.65,1.65,0,.3,.3,.3);
            const halo=mesh(new THREE.TorusGeometry(.85,.08,8,24),c,0,2.3,-.4,g);
            halo.rotation.y=0;
        }
        let rage=100;
        const formNames=['Дракон',...Object.keys(beastForms)];
        for(const g of [dragon,fox,...Object.values(beastForms)]) g.visible=false;
        let transformed = false;
        let formName = '';
        let airJumps = 0;
        function toggleForm() {
            if (sailing || !formNames.includes(state.fruitName)) return;
            if (!transformed && rage < 25) { say("Нужно 25 ярости"); return; }
            transformed = !transformed;
            formName = state.fruitName;
            say(transformed ? 'Трансформация: ' + formName : 'Обычная форма');
        }
        const npc = person(0xeab83e);
        npc.position.set(-5, .08, 5);
        const fruit = mesh(new THREE.IcosahedronGeometry(.6, 1), 0xff5722, 7, .8, 4);
        mesh(new THREE.CylinderGeometry(.06, .06, .4), 0x23743a, 0, .65, 0, fruit);
        const islands = [
            { x: 0, z: 0, name: 'Стартовый остров', radius: 43 },
            { x: 0, z: -125, name: 'Пиратский остров', radius: 34 },
            { x: 125, z: 0, name: 'Лесной остров', radius: 34 },
            { x: -125, z: 0, name: 'Пустыня', radius: 34 },
            { x: -125, z: -125, name: 'Снежный остров', radius: 34 },
            { x: 125, z: -125, name: 'Вулкан', radius: 34 },
            { x: 0, z: -250, name: 'Крепость', radius: 34 },
            { x: 0, z: -400, name: 'Порт второго моря', radius: 34 },
            { x: 125, z: -400, name: 'Кристальный остров', radius: 34 },
            { x: -125, z: -400, name: 'Остров духов', radius: 34 },
            { x: 0, z: -550, name: 'Небесная крепость', radius: 34 },
            { x: 0, z: -700, name: 'Порт третьего моря', radius: 34 },
            { x: 125, z: -700, name: 'Остров титанов', radius: 34 },
            { x: -125, z: -700, name: 'Долина драконов', radius: 34 },
            { x: 0, z: -850, name: 'Цитадель дракона', radius: 34 }
        ];
        // Новые острова: чередование интервалов 25, 30, 50 внутри каждого моря.
        const originalIslands = islands.slice();
        const originalBosses = bossNames.slice();
        const seaStarts = [];
        const seaLevels = [1, 700, 1500];
        const seaEnds = [699, 1499, 2800];
        const oldGroups = [[0,7],[7,11],[11,15]];
        const islandLevels = [];
        const oldIndices = [];
        const themes = ['Бухта', 'Риф', 'Форт', 'Архипелаг', 'Лагуна', 'Утёс', 'Гавань'];
        islands.length = 0;
        bossNames.length = 0;
        for (let sea = 0; sea < 3; sea++) {
            seaStarts.push(islands.length);
            let level = seaLevels[sea];
            let n = 0;
            while (level <= seaEnds[sea]) {
                const old = oldGroups[sea][0] + n;
                const existing = old < oldGroups[sea][1];
                const island = existing ? originalIslands[old] : {x: 260 + (n % 6)*125, z: -125 - sea*750 - Math.floor(n/6)*125, radius:34, name: themes[n%themes.length] + ' ' + (n+1) + ' · Море ' + (sea+1)};
                // Каждое море имеет собственную сетку островов.
                island.x = sea * 20000 + (n % 6) * 210;
                island.z = -Math.floor(n / 6) * 210;
                island.radius = 65;
                islands.push(island);
                islandLevels.push(level);
                oldIndices.push(existing ? old : -1);
                bossNames.push(existing ? originalBosses[old] : 'Хранитель · ' + island.name);
                level += [25,30,50][n%3];
                n++;
            }
        }
        function seaOf(index) {
            return index >= seaStarts[2] ? 2 : index >= seaStarts[1] ? 1 : 0;
        }
        function label(text, x, y, z) {
            const canvas = document.createElement('canvas');
            canvas.width = 512;
            canvas.height = 80;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#102238';
            ctx.fillRect(0, 0, 512, 80);
            ctx.fillStyle = 'white';
            ctx.font = 'bold 30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(text, 256, 51);
            const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas) }));
            sprite.position.set(x, y, z);
            sprite.scale.set(8, 1.25, 1);
            scene.add(sprite);
        }
        label('Иброхим · Квест', -5, 3.5, 5);
        const dealer = person(0x713cb5);
        dealer.position.set(-12, .08, 8);
        label('Ойбек · Оружие', -12, 3.5, 8);
        const shipDealer = person(0x168b91);
        shipDealer.position.set(5, .08, 57);
        label('Азиз · Корабли', 5, 3.5, 57);
        const shipDealers = [shipDealer];
        for (const island of islands.slice(1)) {
            const npc = person(0x168b91);
            npc.position.set(island.x + 5, .08, island.z + island.radius - 8);
            shipDealers.push(npc);
            label('Азиз · Корабли', npc.position.x, 3.5, npc.position.z);
        }
        let selectedShipDealer = shipDealer;
        for (const island of islands.slice(1)) {
            mesh(new THREE.CylinderGeometry(67, 70, 2, 64), 0xe6c47d, island.x, -1, island.z);
            mesh(new THREE.CylinderGeometry(60, 60, .12, 64), ({'Пустыня':0xd9b56a,'Снежный остров':0xe8f5ff,'Вулкан':0x66504b,'Крепость':0x81919b}[island.name] || 0x75b64c), island.x, .01, island.z);
            label(island.name, island.x, 7, island.z);
            for (let i = 0; i < 24; i++) {
                const a = i * 2.399;
                const x = island.x + Math.cos(a) * 49;
                const z = island.z + Math.sin(a) * 49;
                mesh(new THREE.CylinderGeometry(.25, .45, 5, 8), 0x895332, x, 2.5, z);
                mesh(new THREE.IcosahedronGeometry(2.5, 1), 0x287e38, x, 5.2, z);
            }
        }
        // Декорации островов: причалы, фонари и башни.
        for (const island of islands) {
            box(5, .35, 10, 0x8d6039, island.x, .12, island.z + island.radius - 2);
            for (const x of [-2, 2]) {
                box(.25, 3, .25, 0x593b25, island.x+x, 1.5, island.z+island.radius-5);
                const lamp = box(.55, .55, .55, 0xffcf70, island.x+x, 3, island.z+island.radius-5);
                lamp.material.emissive.setHex(0xffa030);
            }
            if (island !== islands[0]) {
                mesh(new THREE.CylinderGeometry(2, 2.6, 8, 12), 0x99958a, island.x-18, 4, island.z+12);
                mesh(new THREE.ConeGeometry(3, 3, 12), 0x70413a, island.x-18, 9.5, island.z+12);
            }
        }
        // Архитектура островов и разрушаемые ящики.
        const solids = [];
        const houseButtons = [];
        const breakables = [];
        const debris = [];
        for (const [index, island] of islands.entries()) {
            const wall = [0xe9c18a, 0xb58b66, 0x8eab80, 0xd9ad65, 0xc9e0ef, 0x77615a][index % 6];
            for (let i = 0; i < 3; i++) {
                const x = island.x - 12 + i * 12;
                const z = island.z - 13;
                const h = 4 + (index + i) % 3;
                // Полые дома с открытым входом и отдельными коллизиями стен.
                function houseWall(w, height, d, px, pz, bottom = 0) {
                    box(w, height, d, wall, px, bottom + height / 2, pz);
                    solids.push({x:px, z:pz, w:w/2+.35, d:d/2+.35, h:bottom+height, bottom});
                }
                houseWall(.3,h,5,x-2.85,z);
                houseWall(.3,h,5,x+2.85,z);
                houseWall(6,h,.3,x,z-2.35);
                houseWall(2,h,.3,x-2,z+2.35);
                houseWall(2,h,.3,x+2,z+2.35);
                houseWall(2,h-3,.3,x,z+2.35,3);
                box(6,.12,5,0x98764f,x,.02,z);
                const button = box(.65,.65,.25,0x35e86b,x,1.15,z-2.1);
                button.material.emissive.setHex(0x167733);
                houseButtons.push({button,id:index*3+i,x,z});
                const roof = mesh(new THREE.ConeGeometry(4.7, 2.4, 4), 0x744339, x, h + 1, z);
                roof.rotation.y = Math.PI / 4;

                for (const dx of [-1.9, 1.9]) {
                    box(1, 1.2, .14, 0x49382b, x + dx, 2.6, z + 2.56);
                    const glass = box(.78, .96, .15, 0x9bd7ef, x + dx, 2.6, z + 2.65);
                    glass.material.emissive.setHex(0x193d55);
                    box(.08, 1, .16, 0x49382b, x + dx, 2.6, z + 2.74);
                }
                const crate = new THREE.Group();
                scene.add(crate);
                crate.position.set(x + 3, .65, z + 6);
                box(1.3, 1.3, 1.3, 0x9b673b, 0, 0, 0, crate);
                for (const dx of [-.5, .5]) {
                    box(.14, 1.32, 1.34, 0x61432b, dx, 0, 0, crate);
                }
                breakables.push({crate, timer: 0});
            }
        }
        function smashProps(pos, radius) {
            for (const item of breakables) {
                if (!item.crate.visible || item.crate.position.distanceTo(pos) > radius) continue;
                item.crate.visible = false;
                item.timer = 20;
                for (let i = 0; i < 7; i++) {
                    const p = item.crate.position;
                    const m = box(.22, .3, .5, 0x9b673b, p.x, p.y, p.z);
                    const v = new THREE.Vector3((Math.random()-.5)*8, 3+Math.random()*4, (Math.random()-.5)*8);
                    debris.push({m, v, life: 1.5});
                }
            }
        }
        function updateProps(dt) {
            for (const item of breakables) {
                if (item.timer <= 0) continue;
                item.timer -= dt;
                if (item.timer <= 0) item.crate.visible = true;
            }
            for (let i = debris.length - 1; i >= 0; i--) {
                const d = debris[i];
                d.life -= dt;
                d.v.y -= 14 * dt;
                d.m.position.addScaledVector(d.v, dt);
                d.m.rotation.x += dt * 5;
                if (d.life <= 0 || d.m.position.y < 0) {
                    scene.remove(d.m);
                    d.m.geometry.dispose();
                    d.m.material.dispose();
                    debris.splice(i, 1);
                }
            }
        }
        // Уникальные декорации биомов.
        for (const j of [3,4,5,8,9,12,13,14]) {
            const island = originalIslands[j];
            for (let k = 0; k < 9; k++) {
                const a = k * 2.399;
                const x = island.x + Math.cos(a) * 18;
                const z = island.z + Math.sin(a) * 18;
                const color = ({3:0xc89952,4:0xcceeff,5:0x55332c,8:0x43cfff,9:0xa16de0,12:0x777788,13:0xb54b30,14:0x403344})[j];
                const rock = mesh(new THREE.ConeGeometry(1.6,3+k%4, j===3?4:5),color,x,1.5,z);
                rock.rotation.z = Math.sin(k)*.18;
                if (j===8 || j===9) rock.material.emissive.setHex(j===8?0x145577:0x442266);
            }
        }
        const boat = new THREE.Group();
        scene.add(boat);
        box(3, .7, 6, 0x88502b, 0, 0, 0, boat);
        box(.15, 4, .15, 0x88502b, 0, 2, 0, boat);
        box(2.5, 2.5, .12, 0xfff4dc, 0, 2.7, 0, boat);
        boat.visible = false;
        let sailing = false;
        // Острова, задания и противники первого моря.
        const originalZones = [
            [1, 'Бандит', 50, 100, 15],
            [80, 'Пират', 400, 1600, 160],
            [200, 'Лесной страж', 880, 4000, 400],
            [360, 'Песчаный воин', 1600, 7200, 720],
            [560, 'Ледяной рыцарь', 2800, 11200, 1200],
            [760, 'Огненный страж', 4400, 16000, 2000],
            [960, 'Гвардеец', 6400, 24000, 3200],
            [1200, 'Морской рыцарь', 8800, 35200, 4000],
            [1400, 'Кристальный страж', 12000, 48000, 5200],
            [1600, 'Дух', 16000, 64000, 6400],
            [1800, 'Небесный воин', 20000, 80000, 8000],
            [2000, 'Элитный пират', 26000, 104000, 10000],
            [2200, 'Титан', 32000, 128000, 12000],
            [2400, 'Драконий страж', 40000, 160000, 16000],
            [2600, 'Рыцарь дракона', 52000, 208000, 20000]
        ];
        // Переходы между морями через карту, только после достижения уровня.
        const zones = islandLevels.map((level,i) => {
            const old = oldIndices[i];
            const name = old >= 0 ? originalZones[old][1] : 'Страж · ' + islands[i].name;
            return [level, name, Math.round(50+level*20), Math.round(100+level*80), Math.round(15+level*8)];
        });
        const seaNames = ['Первое море', 'Второе море', 'Третье море'];
        const enemies = [];
        const particles = [];
        const damageLabels = [];
        function impact(position, color, count) {
            for (let i = 0; i < count; i++) {
                const m = mesh(new THREE.OctahedronGeometry(.13), color, position.x, position.y, position.z);
                m.material.emissive.setHex(color);
                m.castShadow = false;
                particles.push({m, life: .45, v: new THREE.Vector3((Math.random()-.5)*9, Math.random()*6, (Math.random()-.5)*9)});
            }
        }
        function damageText(e, amount) {
            const el = document.createElement('div');
            el.className = 'damageFloat';
            el.textContent = Math.round(amount);
            document.body.appendChild(el);
            damageLabels.push({el, pos:e.g.position.clone().add(new THREE.Vector3(0, 2.8, 0)), life:.8});
        }
        const helperNames = ['Иброхим', 'Амир', 'Абдуллох', 'Жавохир', 'Шерзод', 'Умар', 'Юсуф', 'Акмал', 'Фаррух', 'Бобур', 'Рустам', 'Даврон'];
        const rivalNames = ['Дилфуз', 'Нурислам', 'Камрон', 'Жасур', 'Бахром', 'Искандар', 'Анвар'];
        const masterNames = ['Сардор', 'Амирхон', 'Мухаммад'];
        function questName(index) {
            return helperNames[index % helperNames.length] + (index >= helperNames.length ? ' ' + (index + 1) : '');
        }
        const questNPCs = [npc];
        for (let j = 0; j < islands.length; j++) {
            const island = islands[j];
            const zone = zones[j];
            if (j > 0) {
                const giver = person(0xeab83e);
                giver.position.set(island.x - 5, .08, island.z + 5);
                questNPCs.push(giver);
                label(questName(j) + ' · ур. ' + zone[0], island.x - 5, 3.5, island.z + 5);
            }
            for (let i = 0; i < 12; i++) {
                const elite = i >= 6;
                const g = person(elite ? 0x394b9c : 0xb33c39);
                const home = new THREE.Vector3(island.x + 10 + (i % 6) * 5, .08, island.z + (elite ? 25 : -5));
                g.position.copy(home);
                enemies.push({g, home, name:rivalNames[(j+i)%rivalNames.length] + ' · ' + (elite ? 'Элитный страж' : zone[1]), elite, zone:j, hp:zone[2]*(elite?10:5), maxHp:zone[2]*(elite?10:5), respawn:0, attack:0});
            }
            if (j > 0) {
                const g = person(0x972c86);
                g.scale.setScalar(1.7);
                const home = new THREE.Vector3(island.x - 12, .08, island.z - 10);
                g.position.copy(home);
                
                const armor = box(1.05,.45,.65, seaOf(j) === 2 ? 0xb52b19 : seaOf(j) === 1 ? 0x53b9e8 : 0xd4a447,0,1.6,0,g);
                for (const side of [-1,1]) {
                    mesh(new THREE.ConeGeometry(.22,.65,6),0xe9c66b,side*.28,2.65,0,g);
                    box(.48,.22,.52,0x414957,side*.65,1.65,0,g);
                }
                enemies.push({g, home, name:['Тимур','Арслан','Батыр','Шахрух'][j%4] + ' · ' + bossNames[j], zone:j, hp:zone[2]*20, maxHp:zone[2]*20, boss:true, respawn:0, attack:0});
            }
        }
        // Секретные персонажи: по одному на каждом море. Их имена не показываются на карте.
        const secretQuestDefs = [
            { id:'frost', islandIndex: () => seaStarts[0] + 5, name:'Странник Севера', title:'Забытый караван', description:'На этом острове пропал караван. Очисти его от пяти обычных противников.', target:'normal', amount:5, xp:1800, money:2400, fc:40, relic:'Ледяная печать' },
            { id:'spirit', islandIndex: () => seaStarts[1] + 5, name:'Хранитель духов', title:'Тени прошлого', description:'Духи захватили древний проход. Победи трёх элитных стражей на этом острове.', target:'elite', amount:3, xp:6500, money:8500, fc:100, relic:'Печать духов' },
            { id:'dragon', islandIndex: () => seaStarts[2] + 5, name:'Последний драконоборец', title:'Охота на стража', description:'Докажи свою силу: победи босса этого острова.', target:'boss', amount:1, xp:18000, money:22000, fc:250, relic:'Драконья реликвия' }
        ];
        const secretQuestNPCs = secretQuestDefs.map((def, n) => {
            const island = islands[def.islandIndex()];
            const g = person([0x4b8cba,0x8c58bd,0xb85a35][n]);
            g.position.set(island.x + 19, .08, island.z + 14);
            g.scale.setScalar(1.08);
            // Светящийся знак над персонажем подсказывает, что с ним можно поговорить.
            const marker = mesh(new THREE.OctahedronGeometry(.42), [0x78dfff,0xc68cff,0xffa45b][n], g.position.x, 3.45, g.position.z);
            marker.material.emissive.setHex([0x167da5,0x6e28a0,0x9d3d12][n]);
            label('✦ Секретный квест', g.position.x, 4.2, g.position.z);
            return { def, g, marker, islandIndex:def.islandIndex() };
        });

        const fruitDealer = person(0xe87932);
        fruitDealer.position.set(12, .08, 12);
        label('Бекзод · Фрукты', 12, 3.5, 12);
        const fruits = [
            ['Ракета', 150, 0xaaaaaa, 30], ['Бомба', 250, 0x555555, 40],
            ['Дым', 400, 0xdddddd, 50], ['Пламя', 600, 0xff6600, 65],
            ['Лёд', 900, 0x66ddff, 80], ['Песок', 1200, 0xd9b56a, 95],
            ['Тьма', 1800, 0x442266, 110], ['Свет', 2500, 0xffff66, 130],
            ['Магма', 3500, 0xff3300, 160], ['Будда', 5000, 0xffcc44, 190],
            ['Молния', 7000, 0x44aaff, 220], ['Дракон', 25000, 0x33cc55, 350],
            ['Веном', 12000, 0xa64be8, 260],
            ['Тесто', 15000, 0xf2d7ac, 280],
            ['Феникс', 10000, 0x36e5ef, 240],
            ['Кицунэ', 22000, 0x387cff, 320],
            ['Гравитация', 8500, 0x9149db, 230],
            ['Портал', 7500, 0x22aaff, 180],
            ['Мамонт', 14000, 0x96704b, 270],
            ['Тень', 11000, 0x542080, 250],
            ['Газ', 18000, 0x80e8aa, 300],
            ['Леопард', 20000, 0xffb341, 310],
            ['Тигр',21000,0xe68b23,320], ['Йети',23000,0xe0f5ff,330], ['Тираннозавр',19000,0x668c38,305], ['Алмаз',4500,0x88eaff,170], ['Резина',5500,0xf26345,195], ['Боль',13000,0xe44b62,265], ['Магнит',24000,0x7b8da8,340]
        ];
        // Независимые локальные профили. Старое сохранение остаётся в первом профиле.
        const profileListKey = 'fruit-legends-profiles';
        const profileActiveKey = 'fruit-legends-active-profile';
        let profiles = [{id:'default', name:'Игрок 1'}];
        let profileId = 'default';
        try {
            const stored = JSON.parse(localStorage.getItem(profileListKey));
            if (Array.isArray(stored) && stored.length) profiles = stored;
            const selected = localStorage.getItem(profileActiveKey);
            if (profiles.some(p => p.id === selected)) profileId = selected;
        } catch (error) { console.warn(error); }
        const saveKey = profileId === 'default' ? 'fruit-legends-v1' : 'fruit-legends-v1-profile-' + profileId;
        let resettingProgress = false;
        let state = { level: 1, xp: 0, money: 0, hp: 100, energy: 100, fruit: false, quest: 0, kills: 0 };
        try {
            let s = JSON.parse(localStorage.getItem(saveKey));
            if (s)
                Object.assign(state, s, { hp: 100, energy: 100 });
        }
        catch {
        }
        if (state.quest === 3) {
            state.quest = 0;
            state.kills = 0;
        }
        if (state.islandLayout !== 48) {
            const remap = i => oldIndices.indexOf(i);
            state.completed = (state.completed || []).map(remap).filter(i=>i>=0);
            state.secrets = (state.secrets || []).map(remap).filter(i=>i>=0);
            state.quest = 0;
            state.kills = 0;
            state.questZone = 0;
            state.islandLayout = 48;
        }
        state.completed = state.completed || [];
        state.secrets = state.secrets || [];
        state.secretQuest = state.secretQuest || null;
        state.secretQuestsDone = state.secretQuestsDone || [];
        state.secretRelics = state.secretRelics || [];
        state.weapon = state.weapon || 'Кулаки';
        state.boat = !!state.boat;
        state.owned = [...new Set(['Кулаки', ...(state.owned || []), state.weapon])];
        state.attributes = state.attributes || { melee: 0, sword: 0, defense: 0, fruit: 0 };
        function maxHP() {
            return 100 + 100 * state.attributes.fruit;
        }
        function maxEnergy() {
            return 100 + 100 * state.attributes.melee;
        }
        state.hp = maxHP();
        state.energy = maxEnergy();
        state.points = state.points ?? (state.level - 1) * 3;
        state.questZone = state.questZone || 0;
        state.fruitName = state.fruitName || (state.fruit ? 'Пламя' : '');
        state.mastery = state.mastery || {};
        state.fc = state.fc ?? 500;
        state.houseRewards = state.houseRewards || [];
        for (const item of houseButtons) {
            if (state.houseRewards.includes(item.id)) {
                item.button.material.color.setHex(0x555555);
                item.button.material.emissive.setHex(0x000000);
            }
        }
        function claimHouseButton() {
            const item = houseButtons.find(b => Math.abs(player.position.x-b.x)<2.3 && player.position.z>b.z-2.1 && player.position.z<b.z+1.5 && player.position.distanceTo(b.button.position)<3.5);
            if (!item) return false;
            if (state.houseRewards.includes(item.id)) return false;
            state.houseRewards.push(item.id);
            state.fc += 100;
            item.button.material.color.setHex(0x555555);
            item.button.material.emissive.setHex(0x000000);
            say('Секретная кнопка! +100 FC');
            save();
            return true;
        }
        state.permanent = state.permanent || [];
        state.storedFruits = state.storedFruits || {};
        state.skins = state.skins || {};
        state.heldFruit = state.heldFruit || null;
        state.fragments = state.fragments || 0;
        state.awakened = state.awakened || {};
        state.style = state.style || 'Обычный';
        const styles = {
            'Обычный': [0, 1],
            'Электро': [1500, 1.5],
            'Огненный кулак': [5000, 2],
            'Драконий коготь': [15000, 3]
        };
        let raid = null;
        function startRaid() {
            if (raid || state.level < 700 || sailing || paused) return;
            const zone = islands.reduce((best, island, i) => Math.hypot(player.position.x-island.x, player.position.z-island.z) < Math.hypot(player.position.x-islands[best].x, player.position.z-islands[best].z) ? i : best, 0);
            if (seaOf(zone) === 0 || Math.hypot(player.position.x-islands[zone].x, player.position.z-islands[zone].z) > 15) {
                say('Рейд доступен на суше второго или третьего моря');
                return;
            }
            raid = {zone, kills: 0, time: 120};
            $('inventory').hidden = true;
            say('Рейд начался! Победи 10 врагов острова.');
        }
        function renderUpgrades() {
            $('fragments').textContent = 'Фрагменты: ' + state.fragments;
            $('awaken').disabled = !state.fruit || !!state.awakened[state.fruitName] || state.fragments < 500;
            $('awaken').textContent = state.awakened[state.fruitName] ? 'Фрукт пробуждён' : 'Пробудить фрукт (500 фрагментов)';
            $('styles').replaceChildren();
            for (const [name, data] of Object.entries(styles)) {
                const b = document.createElement('button');
                b.textContent = name + ' · $' + data[0] + (state.style === name ? ' ✓' : '');
                b.disabled = state.style === name || state.money < data[0];
                b.onclick = () => {
                    if (state.money < data[0]) return;
                    state.money -= data[0];
                    state.style = name;
                    state.weapon = 'Кулаки';
                    save();
                    openInventory();
                };
                $('styles').appendChild(b);
            }
        }
        $('startRaid').onclick = startRaid;
        $('awaken').onclick = () => {
            if (!state.fruit || state.awakened[state.fruitName] || state.fragments < 500) return;
            state.fragments -= 500;
            state.awakened[state.fruitName] = true;
            save();
            renderUpgrades();
        };
        const races = {
            'Человек': 'Урон',
            'Акула': 'Защита',
            'Кролик': 'Скорость',
            'Ангел': 'Лечение'
        };
        if (!Object.hasOwn(races, state.race)) state.race = 'Человек';
        state.raceStage = Math.max(1, Math.min(4, Number(state.raceStage) || 1));
        const raceLevels = [1, 400, 1200, 2000];
        const racePrices = [0, 1000, 5000, 15000];
        function raceBonus(name) {
            return state.race === name ? state.raceStage : 0;
        }
        function renderRace() {
            $('raceInfo').textContent = state.race + ' V' + state.raceStage + ' · ' + races[state.race];
            const next = state.raceStage;
            $('evolveRace').disabled = next >= 4 || state.level < raceLevels[next] || state.money < racePrices[next];
            $('evolveRace').textContent = next >= 4 ? 'Максимальная эволюция' : 'V' + (next + 1) + ' · ур. ' + raceLevels[next] + ' · $' + racePrices[next];
        }
        let swing = 0;
        let combo = 0;
        let spawnTimer = 45;
        let spawnedName = "Пламя";
        let noticeTimer = 0;
        const effects = [];
        if (state.boat) {
            boat.visible = true;
            boat.position.set(0, -.5, -45);
        }
        if (state.fruit)
            fruit.visible = false;
        const keys = {};
        let yaw = 0, pitch = .35, vy = 0, grounded = true, cool = 0, spell = 0;
        // Расстояние камеры: плавное приближение колёсиком мыши.
        let shiftLock = false;
        let cameraDistance = 8;
        let desiredCameraDistance = 8;
        const shots = [];
        let paused = true;
        let aura = false;
        let observation = false;
        let dodgeCharges = 3;
        let dodgeRecovery = 0;
        const auraRing = mesh(new THREE.TorusGeometry(1.1, .045, 8, 48), 0x9d65ff, 0, .2, 0, player);
        auraRing.rotation.x = Math.PI / 2;
        auraRing.material.emissive.setHex(0x6633ff);
        auraRing.visible = false;
        function toggleAura() {
            if (state.level < 20) return say('Вооружение открывается на уровне 20');
            aura = !aura;
            auraRing.visible = aura;
            say(aura ? 'Вооружение активно: +35% урона' : 'Вооружение выключено');
        }
        function toggleObservation() {
            if (state.level < 50) return say('Наблюдение открывается на уровне 50');
            observation = !observation;
            say(observation ? 'Наблюдение активно' : 'Наблюдение выключено');
        }
        let audio = null;
        function sound(kind) {
            if (!audio || audio.state !== 'running' || Number($('volume').value) === 0) return;
            const oscillator = audio.createOscillator();
            const gain = audio.createGain();
            const now = audio.currentTime;
            const tones = { hit: [130, 45], cast: [480, 95], level: [440, 880], swing: [210, 75] };
            const pair = tones[kind] || tones.hit;
            oscillator.type = kind === 'level' ? 'sine' : 'triangle';
            oscillator.frequency.setValueAtTime(pair[0], now);
            oscillator.frequency.exponentialRampToValueAtTime(pair[1], now + .13);
            gain.gain.setValueAtTime(Number($('volume').value) / 100 * .09, now);
            gain.gain.exponentialRampToValueAtTime(.001, now + .16);
            oscillator.connect(gain);
            gain.connect(audio.destination);
            oscillator.start(now);
            oscillator.stop(now + .17);
        }
        function setPaused(value) {
            paused = value;
            $('mainMenu').hidden = !value;
            for (const k in keys) keys[k] = false;
            if (value && document.pointerLockElement) document.exitPointerLock();
        }
        $('playButton').onclick = () => {
            try {
                const Audio = window.AudioContext || window.webkitAudioContext;
                if (Audio && !audio) audio = new Audio();
                if (audio) audio.resume().catch(() => {});
            } catch (error) { console.warn(error); }
            setPaused(false);
        };
        $('pauseButton').onclick = () => setPaused(true);
        function showProfiles() {
            const select = $('profileSelect');
            select.replaceChildren();
            for (const profile of profiles) {
                const option = document.createElement('option');
                option.value = profile.id;
                option.textContent = profile.name;
                select.append(option);
            }
            select.value = profileId;
            $('profileSummary').textContent = `Уровень ${state.level} · ${state.money.toLocaleString()} $ · ${state.fc || 0} FC`;
        }
        function switchProfile(id) {
            if (id === profileId) return;
            try {
                save();
                localStorage.setItem(profileListKey, JSON.stringify(profiles));
                localStorage.setItem(profileActiveKey, id);
                resettingProgress = true;
                location.reload();
            } catch (error) { alert('Не удалось сменить профиль: ' + error.message); }
        }
        showProfiles();
        $('profileSelect').onchange = () => switchProfile($('profileSelect').value);
        // Имя меняется отдельно от идентификатора сохранения.
        $('renameProfile').onclick = () => {
            const profile = profiles.find(p => p.id === profileId);
            const input = prompt('Новое имя аккаунта', profile.name);
            if (input === null || !input.trim()) return;
            const oldName = profile.name;
            profile.name = input.trim().slice(0, 32);
            try {
                localStorage.setItem(profileListKey, JSON.stringify(profiles));
                showProfiles();
            } catch (error) {
                profile.name = oldName;
                alert('Не удалось сохранить имя');
            }
        };
        $('newProfile').onclick = () => {
            const name = prompt('Имя нового игрока');
            if (!name || !name.trim()) return;
            const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8);
            profiles.push({id, name:name.trim().slice(0,32)});
            switchProfile(id);
        };

        // Сброс только сохранения этой игры, после подтверждения.
        $('resetProgress').onclick = () => {
            if (!window.confirm('Удалить весь прогресс FRUIT LEGENDS? Это действие нельзя отменить.')) {
                return;
            }
            try {
                resettingProgress = true;
                localStorage.removeItem(saveKey);
                window.location.reload();
            } catch (error) {
                resettingProgress = false;
                window.alert('Не удалось сбросить прогресс: ' + error.message);
            }
        };

        $('quality').onchange = () => {
            const high = $('quality').value === 'high';
            renderer.shadowMap.enabled = high;
            renderer.setPixelRatio(high ? Math.min(devicePixelRatio, 2) : 1);
            renderer.setSize(innerWidth, innerHeight);
            scene.traverse(object => {
                if (object.isMesh) object.material.needsUpdate = true;
            });
        };
        function say(t) {
            $('msg').textContent = t;
        }
        function save() {
            if (resettingProgress) return;
            try {
                localStorage.setItem(saveKey, JSON.stringify(state));
            }
            catch {
            }
        }
        function reward(xp, money) {
            state.xp += Math.floor(xp * (state.xpMultiplier || 1));
            state.money += money;
            state.fc += Math.max(1, Math.floor(money / 100));
            while (state.level < MAX_LEVEL && state.xp >= state.level * 50) {
                state.xp -= state.level * 50;
                state.level++;
                sound("level");
                state.points += 3;
                say('Новый уровень: ' + state.level);
            }
            if (state.level === MAX_LEVEL)
                state.xp = 0;
            save();
        }
        // Награды за исследование и охоту, сохраняемые локально.
        state.worldKills = state.worldKills || 0;
        state.visited = state.visited || [];
        state.claimedMilestones = state.claimedMilestones || [];
        const milestones = [
            ['Охотник', 10, 100],
            ['Ветеран', 50, 250],
            ['Легенда', 200, 500]
        ];
        function checkMilestones() {
            for (const [name, count, coins] of milestones) {
                if (state.worldKills >= count && !state.claimedMilestones.includes(name)) {
                    state.claimedMilestones.push(name);
                    state.fc += coins;
                    say('Достижение: ' + name + ' · +' + coins + ' FC');
                }
            }
        }
        function hit(e, d) {
            if (e.hp <= 0)
                return;
            d *= 1 + raceBonus('Человек') * .08;
            e.hp -= d;
            sound("hit");
            e.flash = .16;
            damageText(e, d);
            impact(e.g.position.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xffbb55, 5);
            if (e.hp <= 0) {
                if (raid && e.zone === raid.zone) {
                    raid.kills++;
                    if (raid.kills >= 10) {
                        raid = null;
                        state.fragments += 500;
                        reward(5000, 2000);
                        say('Рейд завершён! +500 фрагментов');
                    }
                }
                state.worldKills++;
                checkMilestones();
                e.deathTime = 0;
                e.respawn = e.boss ? 25 : 5;
                const zone = zones[e.zone];
                reward(zone[3] * (e.boss ? 5 : 1), zone[4] * (e.boss ? 5 : 1));
                state.mastery[state.weapon] = (state.mastery[state.weapon] || 0) + 1;
                if (e.boss) {
                    const loot = seaOf(e.zone) === 2 ? 'Клинок дракона' : seaOf(e.zone) === 1 ? 'Кристальный меч' : 'Двойной клинок';
                    if (!state.owned.includes(loot) && Math.random() < .25) {
                        state.owned.push(loot);
                        say('Редкая добыча: ' + loot);
                    } else {
                        say(bossNames[e.zone] + ' побеждён!');
                    }
                }
                if (state.quest === 1 && e.zone === state.questZone && !e.boss && !!e.elite === !!state.questElite) {
                    state.kills++;
                    if (state.kills >= 3) {
                        state.quest = 2;
                        say('Квест выполнен! Вернись к NPC.');
                    }
                }
                if (state.secretQuest && !state.secretQuest.completed) {
                    const activeSecret = secretQuestDefs.find(q => q.id === state.secretQuest.id);
                    const targetMatches = activeSecret && e.zone === state.secretQuest.zone && (
                        activeSecret.target === 'boss' ? !!e.boss : activeSecret.target === 'elite' ? (!!e.elite && !e.boss) : (!e.elite && !e.boss)
                    );
                    if (targetMatches) {
                        state.secretQuest.progress++;
                        if (state.secretQuest.progress >= activeSecret.amount) {
                            state.secretQuest.completed = true;
                            say('Секретный квест выполнен! Вернись к ' + activeSecret.name + '.');
                        } else {
                            say('Секретный квест: ' + state.secretQuest.progress + '/' + activeSecret.amount);
                        }
                    }
                }
                save();
            }
        }
        // Морское событие: охота на змея.
        const serpent = new THREE.Group();
        scene.add(serpent);
        serpent.visible = false;
        const segments = [];
        for (let i = 0; i < 12; i++) {
            const part = mesh(new THREE.SphereGeometry(1.2 - i * .055, 12, 10), 0x237d69, 0, 0, 0, serpent);
            segments.push(part);
        }
        const head = mesh(new THREE.SphereGeometry(1.6, 16, 12), 0x145e50, 0, 1, 0, serpent);
        for (const side of [-1, 1]) {
            mesh(new THREE.SphereGeometry(.24, 10, 8), 0xffd34e, side * .85, 1.55, 1.2, serpent);
            const horn = mesh(new THREE.ConeGeometry(.28, 1.4, 8), 0xe8dfbf, side * .85, 2.2, -.3, serpent);
            horn.rotation.z = side * -.35;
        }
        let oceanTimer = 12;
        let serpentHp = 0;
        let leviathan = false;
        let serpentMax = 600;
        let serpentAttack = 0;
        function inOpenWater() {
            return !islands.some(i => Math.hypot(player.position.x-i.x, player.position.z-i.z) <= i.radius);
        }
        function strikeSerpent(damage) {
            if (!serpent.visible || !inOpenWater()) return;
            serpentHp -= damage;
            impact(serpent.position.clone(), 0x55ffbb, 8);
            sound('hit');
            if (serpentHp <= 0) {
                serpent.visible = false;
                const key = leviathan ? "leviathanWins" : "beastWins";
                state[key] = (state[key] || 0) + 1;
                oceanTimer = 35;
                reward((500 + state.level * 5)*(leviathan?4:1), (750 + state.level * 3)*(leviathan?4:1));
                say('Морской змей побеждён! Награда получена.');
            }
        }
        function updateOceanEvent(dt, time) {
            const panel = $('oceanEvent');
            panel.hidden = !inOpenWater();
            if (!inOpenWater()) {
                serpent.visible = false;
                oceanTimer = 12;
                return;
            }
            if (!serpent.visible) {
                oceanTimer -= dt;
                panel.textContent = 'Открытое море · следующее событие: ' + Math.ceil(oceanTimer) + ' сек.';
                if (oceanTimer <= 0) {
                    leviathan = Math.random() < .25;
                    serpent.scale.setScalar(leviathan ? 2.4 : 1);
                    serpentMax = (600 + state.level * 12) * (leviathan ? 4 : 1);
                    serpentHp = serpentMax;
                    serpent.position.copy(player.position).add(new THREE.Vector3(12, 0, 12));
                    serpent.position.y = .2;
                    serpent.visible = true;
                    serpentAttack = 2;
                    say('МОРСКОЕ СОБЫТИЕ: ' + (leviathan ? 'Левиафан' : 'Sea Beast') + '!');
                }
                return;
            }
            const direction = player.position.clone().sub(serpent.position);
            direction.y = 0;
            const distance = direction.length();
            if (distance > 7) serpent.position.addScaledVector(direction.normalize(), dt * 11);
            serpent.rotation.y = Math.atan2(direction.x, direction.z);
            segments.forEach((part, i) => {
                part.position.set(Math.sin(time * 4 - i * .6) * 1.1, Math.sin(time * 3 - i * .5) * .7, -i * 1.5);
            });
            head.position.y = 1 + Math.sin(time * 3) * .3;
            serpentAttack -= dt;
            if (distance < 12 && serpentAttack <= 0) {
                state.hp -= (leviathan ? 24 : 12) * (1 - raceBonus('Акула') * .1) * (transformed ? .65 : 1);
                serpentAttack = 2;
                impact(player.position.clone(), 0x66bbff, 12);
            }
            panel.textContent = (leviathan ? 'ЛЕВИАФАН' : 'SEA BEAST') + ' · HP ' + Math.max(0, Math.ceil(serpentHp)) + '/' + serpentMax + (sailing ? ' · ЛКМ: пушка' : ' · ЛКМ: атака');
        }
        function melee() {
            if (paused) return;
            if (!sailing && claimHouseButton()) return;
            if (sailing) {
                sound('cast');
                if (serpent.visible && serpent.position.distanceTo(player.position) < 35) {
                    burst(serpent.position.clone(), 0xff9933, 3, .25);
                    strikeSerpent(45 + state.level * 2);
                }
                return;
            }
            if (inOpenWater() && serpent.visible && serpent.position.distanceTo(player.position) < 15 && !state.heldFruit) {
                const attr = activeSlot === 0 && state.fruit ? 'fruit' : state.weapon === 'Кулаки' ? 'melee' : 'sword';
                strikeSerpent(30 + state.attributes[attr] * 100);
                swing = .35;
                return;
            }
            if (state.heldFruit) {
                openFruitMenu();
                return;
            }
            if (fruit.visible && player.position.distanceTo(fruit.position) < 3.2) {
                state.heldFruit = spawnedName;
                fruit.visible = false;
                spawnTimer = 90;
                save();
                say('Фрукт в руках. ЛКМ — действия');
                return;
            }
            sound("swing");
            smashProps(player.position, 3.2);
            combo++;
            player.rotation.y = yaw + Math.PI;
            burst(player.position.clone().add(new THREE.Vector3(0, 1.3, 0)), 0xffe6aa, 2, .22);
            swing = .35;
            for (const e of enemies)
                if (e.hp > 0 && e.g.position.distanceTo(player.position) < 3.2)
                    hit(e, Math.round(((weaponDamage[state.weapon] || 25) + 100 * state.attributes[state.weapon === 'Кулаки' ? 'melee' : 'sword']) * (aura ? 1.35 : 1) * (state.weapon === 'Кулаки' ? (styles[state.style] || styles['Обычный'])[1] : 1)));
        }
        let activeSea = 0;
        const seaGroups = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
        function travelSea(index) {
            $('portalPanel').hidden = true;
            if (state.level < seaLevels[index]) {
                say('Нужен уровень ' + seaLevels[index]);
                return;
            }
            if (index === activeSea) return;
            scene.remove(seaGroups[activeSea]);
            activeSea = index;
            scene.add(seaGroups[index]);
            ocean.position.x = index * 20000;
            state.sea = index;
            state.quest = 0;
            state.kills = 0;
            raid = null;
            fruit.visible = false;
            spawnTimer = 10;
            serpent.visible = false;
            const island = islands[seaStarts[index]];
            sailing = false;
            player.position.set(island.x, .08, island.z + 10);
            vy = 0;
            if (state.boat) boat.position.set(island.x, -.5, island.z + island.radius + 2);
            save();
            say(seaNames[index]);
        }
        document.querySelectorAll('[data-sea]').forEach(button => {
            button.addEventListener('click', () => travelSea(Number(button.dataset.sea)));
        });
        delete state.stars;
        function interact() {
            if (!sailing && claimHouseButton()) return;
            if (sailing) {
                const island = islands.find(i => Math.hypot(player.position.x - i.x, player.position.z - i.z) < i.radius + 7);
                if (!island) {
                    say('Подплыви ближе к берегу.');
                    return;
                }
                const index = islands.indexOf(island);
                const required = zones[index][0];
                if (state.level < required) {
                    say('Нужен уровень ' + required);
                    return;
                }
                const angle = Math.atan2(player.position.z - island.z, player.position.x - island.x);
                player.position.set(island.x + Math.cos(angle) * (island.radius - 2), .08, island.z + Math.sin(angle) * (island.radius - 2));
                sailing = false;
                say('Ты сошёл на берег.');
                return;
            }
            if (boat.visible && player.position.distanceTo(boat.position) < 9) {
                sailing = true;
                say('Корабль: WASD — плыть, E — высадиться у берега.');
                return;
            }
            if (player.position.distanceTo(dealer.position) < 4) {
                openShop('weapon');
                return;
            }
            const nearbyShipDealer = shipDealers.find(npc => player.position.distanceTo(npc.position) < 4);
            if (nearbyShipDealer) {
                selectedShipDealer = nearbyShipDealer;
                openShop('boat');
                return;
            }
            if (player.position.distanceTo(fruitDealer.position) < 4) {
                openShop('fruit');
                return;
            }
            const secretNPC = secretQuestNPCs.find(n => player.position.distanceTo(n.g.position) < 4.5);
            if (secretNPC) {
                openSecretQuestDialog(secretNPC);
                return;
            }
            for (const secret of secrets) {
                if (secret.g.visible && player.position.distanceTo(secret.g.position) < 3) {
                    secret.g.visible = false;
                    state.secrets.push(secret.index);
                    reward(100 + secret.index * 100, 250 + secret.index * 150);
                    say('Секретный сундук найден!');
                    return;
                }
            }
            const j = questNPCs.findIndex(n => player.position.distanceTo(n.position) < 4);
            if (j < 0) {
                say('Подойди к торговцу или NPC задания.');
                return;
            }
            if (state.level < zones[j][0]) {
                say('Нужен уровень ' + zones[j][0]);
                return;
            }
            openQuestDialog(j);
        }
        function dialog(title, message) {
            dialogueActor = questNPCs.concat([dealer, fruitDealer], shipDealers, secretQuestNPCs.map(n=>n.g)).sort((a,b)=>a.position.distanceTo(player.position)-b.position.distanceTo(player.position))[0];
            releaseControls();
            $('dialogTitle').textContent = title;
            $('dialogText').textContent = message;
            $('dialogChoices').replaceChildren();
            $('questDialog').hidden = false;
        }
        function choice(text, action) {
            const button = document.createElement('button');
            button.textContent = text;
            button.onclick = action;
            $('dialogChoices').appendChild(button);
        }
        $('closeDialog').onclick = () => $('questDialog').hidden = true;
        function openQuestDialog(j) {
            const q = zones[j];
            dialog(questName(j) + ' · Мастер заданий', 'Привет, путешественник! Я ' + questName(j) + '. ' + (j%2 ? 'Помогу тебе освоить этот остров.' : 'Остров нуждается в твоей помощи.') + ' Выбери задание.');
            if (state.quest === 0) {
                choice('Победить 3: ' + q[1] + ' | ' + q[3]*4 + ' XP', () => {
                    state.questZone = j;
                    state.questElite = false;
                    state.quest = 1;
                    state.kills = 0;
                    save();
                    $('questDialog').hidden = true;
                    say('Задание принято!');
                });
                choice('Победить 3 элитных стражей', () => {
                    state.questZone = j;
                    state.questElite = true;
                    state.quest = 1;
                    state.kills = 0;
                    save();
                    $('questDialog').hidden = true;
                });
            } else if (state.quest === 2 && state.questZone === j) {
                choice('Получить награду', () => {
                    state.quest = 0;
                    state.kills = 0;
                    if (!state.completed.includes(j)) state.completed.push(j);
                    reward(q[3]*4*(state.questElite?2:1), q[4]*7*(state.questElite?2:1));
                    save();
                    $('questDialog').hidden = true;
                });
            } else {
                $('dialogText').textContent = 'У тебя уже есть задание.';
                choice('Отменить текущее задание', () => {
                    state.quest = 0;
                    state.kills = 0;
                    save();
                    openQuestDialog(j);
                });
            }
        }
        function openSecretQuestDialog(npcData) {
            const def = npcData.def;
            const done = state.secretQuestsDone.includes(def.id);
            dialog(def.name + ' · ' + def.title, def.description);
            dialogueActor = npcData.g;
            if (done) {
                $('dialogText').textContent = 'Ты уже помог мне. Эта история завершена. Спасибо, легенда!';
                return;
            }
            if (state.secretQuest && state.secretQuest.id === def.id) {
                if (state.secretQuest.completed) {
                    $('dialogText').textContent = 'Ты справился! Забирай награду за тайное поручение.';
                    choice('Забрать награду', () => {
                        reward(def.xp, def.money);
                        state.fc += def.fc;
                        state.secretRelics.push(def.relic);
                        state.secretQuestsDone.push(def.id);
                        state.secretQuest = null;
                        save();
                        $('questDialog').hidden = true;
                        say('Секретная награда: ' + def.relic + ' · +' + def.fc + ' FC');
                    });
                } else {
                    $('dialogText').textContent = def.description + ' Прогресс: ' + state.secretQuest.progress + '/' + def.amount + '.';
                }
                return;
            }
            if (state.secretQuest) {
                const active = secretQuestDefs.find(q => q.id === state.secretQuest.id);
                $('dialogText').textContent = 'Сначала закончи поручение «' + (active ? active.title : 'Секретный квест') + '». Одновременно можно выполнять только один секретный квест.';
                return;
            }
            choice('Принять секретный квест', () => {
                state.secretQuest = { id:def.id, zone:npcData.islandIndex, progress:0, completed:false };
                save();
                $('questDialog').hidden = true;
                say('Принят секретный квест: ' + def.title);
            });
        }

        function summonLocalBoat() {
            const port = islands.reduce((a,b) => a && Math.hypot(a.x-selectedShipDealer.position.x,a.z-selectedShipDealer.position.z) < Math.hypot(b.x-selectedShipDealer.position.x,b.z-selectedShipDealer.position.z) ? a : b, null);
            boat.visible = true;
            boat.position.set(port.x, -.5, port.z + port.radius + 2);
            say('Лодка готова у причала.');
        }
        function openShop(kind) {
            document.exitPointerLock?.();
            const shop = $('shop');
            shop.hidden = false;
            $('shopTitle').textContent = kind === 'fruit' ? 'Бекзод · Магазин фруктов' : kind === 'weapon' ? 'Ойбек · Оружейная лавка' : 'Азиз · Верфь';
            const goods = kind === 'fruit' ? [...fruits, ['Случайный фрукт', 1000]] : kind === 'weapon' ? [['Катана', 100], ['Сабля', 250], ['Двойной клинок', 2500], ['Кристальный меч', 12000], ['Клинок дракона', 50000]] : [['Парусная лодка', 150]];
            $('goods').replaceChildren();
            for (const [name, price] of goods) {
                const button = document.createElement('button');
                button.textContent = name + ' — $' + price;
                button.onclick = () => {
                    if (state.owned.includes(name) || (kind === 'boat' && state.boat)) {
                        if (kind === 'boat' && state.boat) {
                            summonLocalBoat();
                            shop.hidden = true;
                            return;
                        }
                        say('Уже куплено.');
                        shop.hidden = true;
                        return;
                    }
                    if (state.money < price) {
                        say('Недостаточно монет.');
                        shop.hidden = true;
                        return;
                    }
                    state.money -= price;
                    if (kind === 'fruit') {
                        state.fruit = true;
                        state.fruitName = name === 'Случайный фрукт' ? fruits[Math.floor(Math.random()*fruits.length)][0] : name;
                    } else if (kind === 'weapon') {
                        state.weapon = name;
                        state.owned.push(name);
                    } else {
                        state.boat = true;
                        boat.visible = true;
                        summonLocalBoat();
                    }
                    save();
                    shop.hidden = true;
                    say('Куплено: ' + name);
                };
                $('goods').appendChild(button);
            }
        }
        function openInventory() {
            document.exitPointerLock?.();
            for (const k in keys) keys[k] = false;
            $('inventory').hidden = false;
            $('raceSelect').value = state.race;
            renderRace();
            renderUpgrades();
            $('items').replaceChildren();
            for (const name of state.owned) {
                const button = document.createElement('button');
                button.textContent = name + ' — экипировать';
                button.onclick = () => {
                    const picker = document.createElement('div');
                    picker.textContent = 'Выбери ячейку (1 — фрукт):';
                    for (let i = 1; i < 5; i++) {
                        const b = document.createElement('button');
                        b.textContent = String(i + 1);
                        b.onclick = () => {
                            state.slots = state.slots.map(v => v === name ? null : v);
                            state.slots[i] = name;
                            selectSlot(i);
                            save();
                            openInventory();
                        };
                        picker.appendChild(b);
                    }
                    button.replaceWith(picker);
                };
                $('items').appendChild(button);
            }
            if (state.secretRelics.length) {
                const relics = document.createElement('p');
                relics.textContent = '✦ Секретные реликвии: ' + state.secretRelics.join(', ');
                $('items').appendChild(relics);
            }
            $('points').textContent = 'Свободные очки: ' + state.points;
            $('attributes').replaceChildren();
            for (const [key, name] of Object.entries({melee:'Рукопашный бой', sword:'Меч', defense:'Защита', fruit:'Фрукт'})) {
                const button = document.createElement('button');
                button.textContent = name + ': ' + state.attributes[key] + ' (+)';
                button.disabled = state.points <= 0;
                button.onclick = () => {
                    if (state.points <= 0) return;
                    const count = Math.min(state.points, Math.floor(Number($('statAmount').value)));
                    if (!Number.isFinite(count) || count < 1) return;
                    state.points -= count;
                    state.attributes[key] += count;
                    if (key === 'fruit') state.hp += 100 * count;
                    if (key === 'melee') state.energy += 100 * count;
                    save();
                    openInventory();
                };
                $('attributes').appendChild(button);
            }
            renderStored();
            $('fruitItem').textContent = state.fruit ? 'Фрукт: ' + state.fruitName + ' · мастерство ' + (state.mastery[state.fruitName] || 0) : 'Фрукт: нет';
        }
        $('raceSelect').onchange = () => {
            const name = $('raceSelect').value;
            if (name === state.race) return;
            if (state.money < 500) {
                $('raceSelect').value = state.race;
                say('Для смены расы нужно $500');
                return;
            }
            state.money -= 500;
            state.race = name;
            state.raceStage = 1;
            save();
            renderRace();
        };
        $('evolveRace').onclick = () => {
            const next = state.raceStage;
            if (next >= 4 || state.level < raceLevels[next] || state.money < racePrices[next]) return;
            state.money -= racePrices[next];
            state.raceStage++;
            save();
            renderRace();
            say('Эволюция расы: V' + state.raceStage);
        };
        $('closeInventory').onclick = () => $('inventory').hidden = true;
        $('openInventory').onclick = openInventory;
        $('closeShop').onclick = () => $('shop').hidden = true;
        const skillNames = {
            'Пламя': ['Огненный кулак', 'Огненное кольцо', 'Огненный дождь', 'Солнечный взрыв', 'Огненный рывок'],
            'Дракон': ['Дыхание дракона', 'Коготь дракона', 'Драконий дождь', 'Взрыв дракона', 'Полёт-рывок'],
            'Лёд': ['Ледяное копьё', 'Ледяное поле', 'Град', 'Ледниковый взрыв', 'Ледяной рывок'],
            'Веном': ['Ядовитый плевок', 'Ядовитое облако', 'Ядовитый дождь', 'Взрыв яда', 'Ядовитый рывок'],
            'Тесто': ['Кулак теста', 'Кольцо теста', 'Град кулаков', 'Гигантский удар', 'Рывок теста'],
            'Феникс': ['Перо феникса', 'Кольцо пламени', 'Дождь перьев', 'Возрождение', 'Рывок феникса'],
            'Кицунэ': ['Лисье пламя', 'Круг духов', 'Дождь духов', 'Взрыв девяти хвостов', 'Лисий рывок'],
            'Гравитация': ['Гравитационный шар', 'Поле притяжения', 'Метеориты', 'Гравитационный взрыв', 'Рывок'],
            'Мамонт': ['Удар бивнями', 'Топот', 'Каменный залп', 'Землетрясение', 'Натиск'],
            'Тень': ['Теневой шар', 'Тёмное поле', 'Теневой залп', 'Затмение', 'Теневой шаг'],
            'Газ': ['Газовый шар', 'Облако газа', 'Газовый залп', 'Газовый взрыв', 'Газовый рывок'],
            'Леопард': ['Коготь', 'Рёв', 'Залп когтей', 'Звериный взрыв', 'Прыжок зверя'],
            'Портал': ['Импульс портала', 'Кольцо портала', 'Разломы', 'Взрыв измерения', 'Телепорт']
        };
        function burst(pos, color, radius, life) {
            const m = mesh(new THREE.SphereGeometry(1, 16, 12), color, pos.x, pos.y, pos.z);
            m.material.transparent = true;
            m.material.opacity = .55;
            m.material.depthWrite = false;
            effects.push({m, life, total: life, radius});
        }
        function area(pos, radius, damage) {
            smashProps(pos, radius);
            for (const e of enemies) {
                if (e.hp > 0 && e.g.position.distanceTo(pos) < radius) {
                    hit(e, damage);
                    state.mastery[state.fruitName] = (state.mastery[state.fruitName] || 0) + 1;
                }
            }
            save();
        }
        function legacyCast(key) {
            if (!state.fruit || sailing) return;
            const skill = ['KeyZ','KeyX','KeyC','KeyV','KeyF'].indexOf(key);
            if (skill < 0) return;
            const data = fruits.find(f => f[0] === state.fruitName) || fruits[3];
            const names = skillNames[data[0]] || ['Снаряд', 'Кольцо', 'Залп', 'Взрыв', 'Рывок'];
            const dir = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
            const pos = player.position.clone().add(new THREE.Vector3(0, 1.2, 0));
            const damage = (data[3] * (1 + skill * .5) + state.attributes.fruit * 100) * (transformed ? 1.5 : 1) * (state.awakened[state.fruitName] ? 1.6 : 1);
            player.rotation.y = yaw + Math.PI;
            swing = .35;
            combo++;
            say(names[skill]);
            sound("cast");
            impact(pos, data[2], 12);
            if (['Лёд', 'Газ'].includes(data[0]) && skill === 1) {
                for (const e of enemies) {
                    if (e.hp > 0 && e.g.position.distanceTo(pos) < 9) e.freeze = 3;
                }
            }
            if (['Гравитация', 'Тень'].includes(data[0]) && skill === 1) {
                for (const e of enemies) {
                    if (e.hp > 0 && e.g.position.distanceTo(pos) < 14) e.g.position.lerp(player.position, .65);
                }
            }
            if (data[0] === 'Дракон' && skill === 3) {
                burst(pos, data[2], 23, .8);
                area(pos, 23, damage * 1.5);
                return;
            }
            if (skill === 1 || skill === 3) {
                const radius = (skill === 1 ? 7 : 13) * (data[0] === 'Мамонт' ? 1.5 : 1);
                burst(pos, data[2], radius, .55);
                area(pos, radius, damage);
                if (data[0] === 'Феникс' && skill === 3) state.hp = maxHP();
            } else if (skill === 4) {
                player.position.addScaledVector(dir, 9);
                burst(player.position, data[2], 4, .4);
                area(player.position, 5, damage);
            } else {
                const count = skill === 2 ? 5 : 1;
                for (let i = 0; i < count; i++) {
                    const v = dir.clone().applyAxisAngle(new THREE.Vector3(0,1,0), (i-(count-1)/2)*.17);
                    const m = mesh(new THREE.SphereGeometry(skill === 2 ? .45 : .7, 12, 12), data[2], pos.x, pos.y, pos.z);
                    m.material.emissive.setHex(data[2]);
                    m.material.emissiveIntensity = .6;
                    shots.push({m, v:v.multiplyScalar(30), life:2, damage:damage/count});
                }
            }
        }
        addEventListener('keydown', e => {
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
            if (e.code === 'KeyP' && !e.repeat) {
                setPaused(!paused);
                return;
            }
            if (paused || deathScene) return;
            if (!$('portalPanel').hidden) {
                if (e.code === 'Escape') $('portalPanel').hidden = true;
                return;
            }
            if (e.code === 'KeyI' && !e.repeat && $('shop').hidden) {
                if ($('inventory').hidden) openInventory();
                else $('inventory').hidden = true;
                return;
            }
            if (!$('shop').hidden || !$('inventory').hidden || !$('fruitMenu').hidden || !$('premiumShop').hidden || !$('questDialog').hidden || !$('challenges').hidden) return;
            keys[e.code] = true;
            if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code))
                e.preventDefault();
            if (e.repeat)
                return;
            // Левый Shift переключает фиксацию камеры. Правый Shift — бег.
            if (e.code === 'ShiftLeft') {
                e.preventDefault();
                shiftLock = !shiftLock;
                if (shiftLock) renderer.domElement.requestPointerLock();
                else if (document.pointerLockElement) document.exitPointerLock();
                return;
            }
            if (/^Digit[1-5]$/.test(e.code)) selectSlot(Number(e.code.slice(-1))-1);
            if (e.code === 'KeyT' && activeSlot === 0 && formNames.includes(state.fruitName) && spendSkillEnergy(0)) toggleForm();
            if (e.code === 'KeyJ') toggleAura();
            if (e.code === 'KeyK') toggleObservation();
            if (e.code === 'Space' && !sailing && !grounded && airJumps < 2) {
                airJumps++;
                vy = 8;
                impact(player.position.clone(), 0xcceeff, 8);
            }
            if (e.code === 'KeyQ' && !sailing) {
                safeMove(new THREE.Vector3(-Math.sin(yaw)*5, 0, -Math.cos(yaw)*5));
                impact(player.position.clone(), 0xffffff, 8);
            }
            if (e.code === 'KeyE')
                interact();
            if (['KeyZ','KeyX','KeyC','KeyV','KeyF'].includes(e.code)) cast(e.code);
        });
        addEventListener('keyup', e => keys[e.code] = false);
        addEventListener('blur', () => {
            for (const k in keys)
                keys[k] = false;
        });
        document.addEventListener('pointerlockchange', () => {
            if (document.pointerLockElement !== renderer.domElement) shiftLock = false;
        });
        renderer.domElement.addEventListener('click', () => {
            if (paused || !$('portalPanel').hidden) return;
            if (document.pointerLockElement !== renderer.domElement)
                renderer.domElement.requestPointerLock();
            else
                melee();
        });
        addEventListener('mousemove', e => {
            if (document.pointerLockElement === renderer.domElement) {
                yaw -= e.movementX * Number($("sensitivity").value) / 1000;
                pitch = THREE.MathUtils.clamp(pitch + e.movementY * Number($("sensitivity").value) / 1000, .12, .9);
            }
        });
        renderer.domElement.addEventListener('wheel', e => {
            if (paused || !$('shop').hidden || !$('inventory').hidden || !$('fruitMenu').hidden || !$('premiumShop').hidden || !$('questDialog').hidden) return;
            e.preventDefault();
            const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
            desiredCameraDistance = THREE.MathUtils.clamp(desiredCameraDistance * Math.exp(delta * 0.0015), 2.5, 32);
        }, { passive: false });
        addEventListener('resize', () => {
            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(innerWidth, innerHeight);
        });
        const clock = new THREE.Clock();
        // Экипировка, навигация и столкновения.
        state.slots = state.slots || ['Фрукт', 'Кулаки', state.weapon !== 'Кулаки' ? state.weapon : null, null, null];
        let activeSlot = 1;
        let navigation = false;
        function selectSlot(i) {
            if (i === 0 && !state.fruit) return say('Сначала найди фрукт');
            if (i !== 0 && !state.slots[i]) return;
            activeSlot = i;
            state.weapon = i === 0 ? 'Кулаки' : state.slots[i];

            renderSlots();
        }
        function renderSlots() {
            $('hotbar').replaceChildren();
            for (let i = 0; i < 5; i++) {
                const b = document.createElement('button');
                b.textContent = (i+1) + ' · ' + (i === 0 ? state.fruitName || 'Фрукт' : state.slots[i] || '—');
                b.className = i === activeSlot ? 'selected' : '';
                if (i === 0 && state.skins[state.fruitName]) b.style.color = '#ffd700';
                b.onclick = () => selectSlot(i);
                $('hotbar').appendChild(b);
            }
        }
        renderSlots();
        $('compass').onclick = () => {
            navigation = !navigation;
            $('route').hidden = !navigation;
            updateNavigation();
        };
        function updateNavigation() {
            if (!navigation) return;
            const eligible = zones.map((z,i)=>i).filter(i=>seaOf(i)===activeSea && zones[i][0]<=state.level);
            const target = eligible.find(i=>!state.completed.includes(i));
            const next = target ?? zones.findIndex((z,i)=>seaOf(i)===activeSea && z[0]>state.level);
            if (next < 0) {
                $('route').textContent = 'Все доступные острова пройдены';
                return;
            }
            const island = islands[next];
            const dx = island.x-player.position.x;
            const dz = island.z-player.position.z;
            const angle = Math.atan2(dx,-dz)+yaw;
            $('route').innerHTML = '<span style="display:inline-block;transform:rotate('+angle+'rad)">⬆</span> '+island.name+' · Lv '+zones[next][0]+' · '+Math.round(Math.hypot(dx,dz))+' м';
        }
        function safeMove(delta) {
            const steps = Math.max(1,Math.ceil(delta.length()/.35));
            delta.divideScalar(steps);
            for (let i=0;i<steps;i++) {
                for (const axis of ['x','z']) {
                    const old=player.position[axis];
                    player.position[axis]+=delta[axis];
                    if (!sailing && solids.some(b=>player.position.y<b.h && player.position.y+1.7>(b.bottom||0) && Math.abs(player.position.x-b.x)<b.w && Math.abs(player.position.z-b.z)<b.d)) player.position[axis]=old;
                }
            }
        }
        const secrets = islands.map((island,index)=>{
            const g = new THREE.Group();
            scene.add(g);
            g.position.set(island.x+19,.5,island.z-19);
            box(1.5,1,1,0x855021,0,0,0,g);
            box(.25,1.05,1.05,0xffd34e,0,0,0,g);
            g.visible = !state.secrets.includes(index);
            return {g,index};
        });
        const weaponSkills = ['Режущая волна','Круговой удар','Пронзающий выпад'];
        const styleSkills = ['Мощный удар','Серия ударов','Удар о землю'];
        const fruitMoves = {
    "Ракета": [
        [
            "Ракетный выстрел",
            "shot"
        ],
        [
            "Взрывная мина",
            "mine"
        ],
        [
            "Ракетный залп",
            "volley"
        ],
        [
            "Орбитальная бомбардировка",
            "meteor"
        ],
        [
            "Ракетный прыжок",
            "jump"
        ]
    ],
    "Бомба": [
        [
            "Граната",
            "lob"
        ],
        [
            "Минное поле",
            "mine"
        ],
        [
            "Цепная детонация",
            "chain"
        ],
        [
            "Мегавзрыв",
            "blast"
        ],
        [
            "Взрывной прыжок",
            "jump"
        ]
    ],
    "Дым": [
        [
            "Дымовой поток",
            "cone"
        ],
        [
            "Дымовая завеса",
            "cloud"
        ],
        [
            "Удушающий вихрь",
            "vortex"
        ],
        [
            "Чёрное облако",
            "storm"
        ],
        [
            "Дымовой полёт",
            "flight"
        ]
    ],
    "Пламя": [
        [
            "Огненный кулак",
            "shot"
        ],
        [
            "Огненный столб",
            "pillar"
        ],
        [
            "Огненный торнадо",
            "vortex"
        ],
        [
            "Огромное солнце",
            "meteor"
        ],
        [
            "Огненный полёт",
            "flight"
        ]
    ],
    "Лёд": [
        [
            "Ледяное копьё",
            "spear"
        ],
        [
            "Ледяные шипы",
            "spikes"
        ],
        [
            "Заморозка земли",
            "ice"
        ],
        [
            "Ледниковый период",
            "freeze"
        ],
        [
            "Ледяное скольжение",
            "dash"
        ]
    ],
    "Песок": [
        [
            "Песчаный клинок",
            "slash"
        ],
        [
            "Зыбучий песок",
            "trap"
        ],
        [
            "Песчаный вихрь",
            "vortex"
        ],
        [
            "Пустынная буря",
            "storm"
        ],
        [
            "Песчаный прыжок",
            "jump"
        ]
    ],
    "Тьма": [
        [
            "Тёмный луч",
            "beam"
        ],
        [
            "Чёрная дыра",
            "pull"
        ],
        [
            "Тёмные щупальца",
            "spikes"
        ],
        [
            "Поглощение",
            "drain"
        ],
        [
            "Теневой переход",
            "warp"
        ]
    ],
    "Свет": [
        [
            "Световой луч",
            "beam"
        ],
        [
            "Световые копья",
            "volley"
        ],
        [
            "Зеркальная вспышка",
            "freeze"
        ],
        [
            "Небесный дождь",
            "rain"
        ],
        [
            "Световой полёт",
            "flight"
        ]
    ],
    "Магма": [
        [
            "Магмовый кулак",
            "lob"
        ],
        [
            "Лавовый бассейн",
            "cloud"
        ],
        [
            "Извержение",
            "pillar"
        ],
        [
            "Магмовый дождь",
            "rain"
        ],
        [
            "Лавовый рывок",
            "dash"
        ]
    ],
    "Будда": [
        [
            "Удар ладонью",
            "cone"
        ],
        [
            "Золотая волна",
            "ring"
        ],
        [
            "Удар земли",
            "quake"
        ],
        [
            "Трансформация",
            "form"
        ],
        [
            "Священный прыжок",
            "jump"
        ]
    ],
    "Молния": [
        [
            "Удар молнии",
            "bolt"
        ],
        [
            "Электрическая клетка",
            "trap"
        ],
        [
            "Грозовое облако",
            "storm"
        ],
        [
            "Цепная гроза",
            "chain"
        ],
        [
            "Перемещение молнией",
            "warp"
        ]
    ],
    "Дракон": [
        [
            "Огненное дыхание",
            "cone"
        ],
        [
            "Удар когтями",
            "slash"
        ],
        [
            "Драконий рёв",
            "ring"
        ],
        [
            "Трансформация",
            "form"
        ],
        [
            "Полёт дракона",
            "flight"
        ]
    ],
    "Веном": [
        [
            "Ядовитый плевок",
            "lob"
        ],
        [
            "Ядовитая лужа",
            "cloud"
        ],
        [
            "Ядовитые клыки",
            "spikes"
        ],
        [
            "Ядовитая буря",
            "storm"
        ],
        [
            "Змеиный рывок",
            "dash"
        ]
    ],
    "Тесто": [
        [
            "Ракетный кулак",
            "shot"
        ],
        [
            "Захват противника",
            "pull"
        ],
        [
            "Град кулаков",
            "barrage"
        ],
        [
            "Гигантский кулак",
            "quake"
        ],
        [
            "Катящееся колесо",
            "dash"
        ]
    ],
    "Феникс": [
        [
            "Перо феникса",
            "spear"
        ],
        [
            "Исцеляющее пламя",
            "heal"
        ],
        [
            "Дождь перьев",
            "rain"
        ],
        [
            "Возрождение",
            "revive"
        ],
        [
            "Полёт феникса",
            "flight"
        ]
    ],
    "Кицунэ": [
        [
            "Лисье пламя",
            "volley"
        ],
        [
            "Удар хвостами",
            "ring"
        ],
        [
            "Призрачные лисы",
            "chain"
        ],
        [
            "Трансформация",
            "form"
        ],
        [
            "Звериный бег",
            "dash"
        ]
    ],
    "Гравитация": [
        [
            "Гравитационный луч",
            "beam"
        ],
        [
            "Поле притяжения",
            "pull"
        ],
        [
            "Метеориты",
            "meteor"
        ],
        [
            "Сокрушение",
            "quake"
        ],
        [
            "Антигравитация",
            "jump"
        ]
    ],
    "Портал": [
        [
            "Разлом",
            "slash"
        ],
        [
            "Врата",
            "warp"
        ],
        [
            "Разломы пространства",
            "trap"
        ],
        [
            "Изгнание",
            "repel"
        ],
        [
            "World Gateway — Врата мира",
            "gateway"
        ]
    ],
    "Мамонт": [
        [
            "Удар бивнями",
            "cone"
        ],
        [
            "Топот",
            "quake"
        ],
        [
            "Каменный залп",
            "volley"
        ],
        [
            "Землетрясение",
            "ring"
        ],
        [
            "Натиск",
            "dash"
        ]
    ],
    "Тень": [
        [
            "Теневой клинок",
            "slash"
        ],
        [
            "Поглощение жизни",
            "drain"
        ],
        [
            "Теневые шипы",
            "spikes"
        ],
        [
            "Затмение",
            "storm"
        ],
        [
            "Теневой шаг",
            "warp"
        ]
    ],
    "Газ": [
        [
            "Газовый поток",
            "cone"
        ],
        [
            "Облако газа",
            "cloud"
        ],
        [
            "Газовая ловушка",
            "trap"
        ],
        [
            "Детонация",
            "blast"
        ],
        [
            "Газовый полёт",
            "flight"
        ]
    ],
    "Леопард": [
        [
            "Когти",
            "slash"
        ],
        [
            "Рёв",
            "repel"
        ],
        [
            "Серия когтей",
            "barrage"
        ],
        [
            "Звериный удар",
            "quake"
        ],
        [
            "Прыжок зверя",
            "jump"
        ]
    ]
};
        const newMoves={
            'Тигр':[['Когти','slash'],['Огненный рывок','dash'],['Рёв','repel'],['Форма тигра','form'],['Прыжок','jump']],
            'Йети':[['Снежный шар','shot'],['Ледяные пики','spikes'],['Метель','freeze'],['Форма йети','form'],['Снежный прыжок','jump']],
            'Тираннозавр':[['Укус','cone'],['Хвост','ring'],['Топот','quake'],['Форма ящера','form'],['Охота','dash']],
            'Алмаз':[['Осколок','spear'],['Грань','slash'],['Кристаллы','spikes'],['Броня','form'],['Рывок','dash']],
            'Резина':[['Кулак','shot'],['Град ударов','barrage'],['Пружина','jump'],['Усиление','form'],['Рывок','dash']],
            'Боль':[['Импульс','shot'],['Волна','repel'],['Взрыв','blast'],['Last Stand','form'],['Шаг','warp']],
            'Магнит':[['Металл','volley'],['Притяжение','pull'],['Магнитная буря','storm'],['Броня','form'],['Полёт','flight']]
        };
        Object.assign(fruitMoves,newMoves);
        const transformedMoves={
            'Дракон':['cone','slash','quake','form','flight'], 'Кицунэ':['volley','ring','chain','form','dash'],
            'Мамонт':['cone','quake','repel','form','dash'], 'Феникс':['volley','heal','rain','form','flight'],
            'Веном':['lob','cloud','drain','form','dash'], 'Газ':['cloud','vortex','storm','form','flight'],
            'Йети':['lob','spikes','freeze','form','jump'], 'Тигр':['slash','barrage','blast','form','dash'],
            'Леопард':['slash','barrage','repel','form','jump'], 'Тираннозавр':['cone','ring','quake','form','dash'],
            'Будда':['repel','quake','ring','form','jump'], 'Алмаз':['volley','spikes','ring','form','dash'],
            'Резина':['barrage','repel','blast','form','jump'], 'Боль':['beam','repel','blast','form','warp'], 'Магнит':['volley','pull','storm','form','flight']
        };
        for(const name of formNames) if(fruitMoves[name] && !fruitMoves[name].some(m=>m[1]==='form')) fruitMoves[name][3]=['Трансформация','form'];
        function currentSkills() {
            if (activeSlot !== 0) return state.weapon === 'Кулаки' ? styleSkills : weaponSkills;
            return (fruitMoves[state.fruitName] || []).map(move => move[0]);
        }
        const hazards = [];
        const moveVisuals = [];
        let flightTime = 0;
        function visual(geometry, at, color, life = .5) {
            if (moveVisuals.length >= 180) return null;
            const m = mesh(geometry, color, at.x, at.y, at.z);
            m.material.emissive.setHex(color);
            m.material.emissiveIntensity = .8;
            m.material.transparent = true;
            moveVisuals.push({m, life, total: life});
            return m;
        }
        function spendSkillEnergy(n) {
            const cost = 10;
            if (state.energy < cost) {
                say('Недостаточно энергии! Нужно ' + cost);
                return false;
            }
            state.energy -= cost;
            return true;
        }
        // Портал: выбор любого острова только в текущем море.
        function openPortal() {
            if (state.energy < 10) return say('Недостаточно энергии! Нужно 10');
            releaseControls();
            $('portalSea').textContent = seaNames[activeSea] + ' · 10 энергии';
            const list = $('portalIslands');
            list.replaceChildren();
            islands.forEach((island, index) => {
                if (seaOf(index) !== activeSea) return;
                const button = document.createElement('button');
                button.textContent = island.name + ' · Lv. ' + zones[index][0];
                button.onclick = () => portalTravel(index);
                list.appendChild(button);
            });
            $('portalPanel').hidden = false;
        }
        function portalTravel(index) {
            if ($('portalPanel').hidden || paused || deathScene || sailing || activeSlot !== 0 || state.fruitName !== 'Портал' || seaOf(index) !== activeSea) return;
            if (!spendSkillEnergy(4)) return;
            $('portalPanel').hidden = true;
            const island = islands[index];
            burst(player.position.clone(), 0x22aaff, 4, .4);
            player.position.set(island.x, .08, island.z + 10);
            companion.position.copy(player.position).add(new THREE.Vector3(2, 0, 1));
            vy = 0;
            grounded = true;
            airJumps = 0;
            flightTime = 0;
            burst(player.position.clone(), 0x22aaff, 4, .4);
            sound('cast');
            save();
            say('World Gateway: ' + island.name);
        }
        $('closePortal').onclick = () => { $('portalPanel').hidden = true; };
        function cast(key) {
            if (sailing || state.heldFruit) return;
            const n = ['KeyZ','KeyX','KeyC','KeyV','KeyF'].indexOf(key);
            if (n < 0) return;
            const dir = new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
            const pos = player.position.clone().add(new THREE.Vector3(0,1,0));
            const at = d => pos.clone().addScaledVector(dir,d);
            swing = .35;
            combo++;
            if (activeSlot !== 0) {
                if (n > 2) return;
                if (!spendSkillEnergy(n)) return;
                const sword = state.weapon !== 'Кулаки';
                const d = (weaponDamage[state.weapon]+state.attributes[sword?'sword':'melee']*100)*(n+1)*(sword?1:styles[state.style][1]);
                if (n === 2) safeMove(dir.clone().multiplyScalar(5));
                burst(n===0?at(6):player.position,sword?0xcceeff:0xff9933,n===1?8:5,.35);
                area(n===0?at(6):player.position,n===1?8:5,d);
                return;
            }
            const data = fruits.find(f => f[0] === state.fruitName);
            if (!state.fruit || !data) return;
            if (data[0] === 'Портал' && n === 4) {
                openPortal();
                return;
            }
            if (!spendSkillEnergy(n)) return;
            let [name, mode] = fruitMoves[data[0]][n];
            if (transformed && transformedMoves[data[0]]) {
                if(mode !== "form") { mode = transformedMoves[data[0]][n]; if(mode === "form") mode="blast"; name="Усиленная форма: "+name; }
            }
            const color = state.skins[data[0]] ? 0xffd700 : data[2];
            const damage = (data[3]+state.attributes.fruit*100)*(1+n*.45)*(transformed?1.5:1)*(state.awakened[data[0]]?1.6:1);
            const targets = enemies.filter(e => e.hp>0 && e.g.position.distanceTo(pos)<40);
            const strike = (e,d=damage) => {
                hit(e,d);
                state.mastery[data[0]] = (state.mastery[data[0]]||0)+1;
            };
            const zone = (center,r,d=damage) => {
                smashProps(center,r);
                for (const e of targets) if(e.g.position.distanceTo(center)<r) strike(e,d);
            };
            const ring = (center,r) => {
                const m=visual(new THREE.TorusGeometry(r,.18,8,40),center,color);
                if(m) m.rotation.x=Math.PI/2;
            };
            const column = (center,h=9) => visual(new THREE.CylinderGeometry(.5,1.4,h,12),center.clone().add(new THREE.Vector3(0,h/2,0)),color);
            const shot = (direction,geo,speed,d) => {
                if(shots.length>=160) return;
                const m=mesh(geo,color,pos.x,pos.y,pos.z);
                m.material.emissive.setHex(color);
                m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction);
                shots.push({m,v:direction.clone().multiplyScalar(speed),life:2,damage:d});
            };
            const field = (center,r,kind) => {
                ring(center,r);
                if(hazards.length<35) hazards.push({pos:center,color,radius:r,damage:damage/5,life:3,tick:0,mode:kind});
            };
            say(name);
            sound('cast');
            switch(mode) {
                case 'shot': shot(dir,new THREE.SphereGeometry(.85,12,8),36,damage); break;
                case 'spear': shot(dir,new THREE.ConeGeometry(.45,3,8),48,damage); break;
                case 'volley':
                    for(let i=-2;i<=2;i++) shot(dir.clone().applyAxisAngle(new THREE.Vector3(0,1,0),i*.16),new THREE.ConeGeometry(.4,1.5,8),32,damage*.45);
                    break;
                case 'lob': burst(at(12),color,5,.7); zone(at(12),5); break;
                case 'mine': field(at(7),5,'mine'); break;
                case 'cloud': field(at(9),8,'cloud'); break;
                case 'trap': field(at(8),6,'trap'); break;
                case 'ice': field(at(6),10,'ice'); break;
                case 'storm': field(at(12),13,'storm'); break;
                case 'vortex': field(at(9),8,'vortex'); break;
                case 'pillar': column(at(8),14); zone(at(8),4); break;
                case 'bolt': column(at(12),22); zone(at(12),5); break;
                case 'spikes':
                    for(let i=1;i<=5;i++){const c=at(i*3); visual(new THREE.ConeGeometry(1,5,5),c,color); zone(c,2.5,damage*.5);}
                    break;
                case 'meteor': case 'rain':
                    for(let i=0;i<7;i++){const c=at(12).add(new THREE.Vector3(Math.sin(i*2.4)*7,0,Math.cos(i*2.4)*7)); column(c,mode==='meteor'?15:8); burst(c,color,3,.7); zone(c,4,damage*.45);}
                    break;
                case 'beam': case 'cone': case 'slash': {
                    const length=mode==='beam'?30:mode==='cone'?15:9;
                    const m=visual(new THREE.CylinderGeometry(mode==='cone'?2.8:.4,.25,length,12),at(length/2),color);
                    if(m) m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);
                    for(const e of targets){const v=e.g.position.clone().sub(pos);v.y=0;const d=v.dot(dir);if(d>0&&d<length&&v.clone().cross(dir).length()<(mode==='cone'?2+d*.2:mode==='slash'?4:1.8)) strike(e);}
                    break;
                }
                case 'chain':
                    targets.sort((a,b)=>a.g.position.distanceTo(pos)-b.g.position.distanceTo(pos));
                    for(const e of targets.slice(0,5)){column(e.g.position,8);strike(e,damage*.8);}
                    break;
                case 'pull': case 'repel': case 'freeze': case 'drain':
                    ring(at(6),12);
                    for(const e of targets) if(e.g.position.distanceTo(at(6))<12){
                        if(mode==='pull') e.g.position.lerp(at(6),.65);
                        if(mode==='repel') e.g.position.addScaledVector(e.g.position.clone().sub(pos).normalize(),7);
                        if(mode==='freeze') e.freeze=4;
                        if(mode==='drain') state.hp=Math.min(maxHP(),state.hp+8);
                        strike(e);
                    }
                    break;
                case 'barrage': for(let i=0;i<6;i++){const c=at(3+i);burst(c,color,2,.25);zone(c,2,damage*.25);} break;
                case 'blast': burst(at(8),color,14,.8);zone(at(8),14);break;
                case 'quake': for(let i=3;i<=12;i+=3) ring(pos,i);zone(pos,12);break;
                case 'ring': ring(pos,10);zone(pos,10);break;
                case 'heal': state.hp=Math.min(maxHP(),state.hp+35);ring(pos,5);break;
                case 'revive': state.hp=maxHP();ring(pos,9);zone(pos,9,damage*.5);break;
                case 'form': toggleForm();break;
                case 'jump': vy=14;grounded=false;ring(pos,5);zone(pos,5);break;
                case 'flight': flightTime=3;vy=6;grounded=false;ring(pos,3);break;
                case 'dash': case 'warp': case 'longwarp':
                    ring(pos,3);safeMove(dir.clone().multiplyScalar(mode==='longwarp'?25:mode==='warp'?15:9));ring(player.position,4);zone(player.position,5);break;
            }
            save();
        }
        function updateHazards(dt) {
            if(flightTime>0){flightTime-=dt;if(!sailing){vy=2;safeMove(new THREE.Vector3(-Math.sin(yaw)*12*dt,0,-Math.cos(yaw)*12*dt));}}
            for(let i=moveVisuals.length-1;i>=0;i--){const v=moveVisuals[i];v.life-=dt;v.m.material.opacity=Math.max(0,v.life/v.total);if(v.life<=0){scene.remove(v.m);v.m.geometry.dispose();v.m.material.dispose();moveVisuals.splice(i,1);}}
            for(let i=hazards.length-1;i>=0;i--){
                const h=hazards[i];h.life-=dt;h.tick-=dt;
                if(h.tick<=0){
                    h.tick=.5;
                    const victims=enemies.filter(e=>e.hp>0&&e.g.position.distanceTo(h.pos)<h.radius);
                    if(h.mode!=='mine'||victims.length){
                        burst(h.pos,h.color,h.radius,.5);
                        for(const e of victims){if(h.mode==='ice'||h.mode==='trap') e.freeze=1.2;if(h.mode==='vortex') e.g.position.lerp(h.pos,.2);hit(e,h.mode==='mine'?h.damage*5:h.damage);}
                        if(h.mode==='mine') h.life=0;
                    }
                }
                if(h.life<=0) hazards.splice(i,1);
            }
        }
        // Индивидуальные полоски здоровья противников.
        for (const e of enemies) {
            e.hpLabel = document.createElement('div');
            e.hpLabel.className = 'enemyHP';
            document.body.appendChild(e.hpLabel);
        }
        // Плавание: отдельный визуальный корпус, физическая позиция остаётся на суше/уровне воды.
        const swimBody = new THREE.Group();
        player.add(swimBody);
        for (const part of [...humanParts, raceLook]) swimBody.add(part);
        let swimBlend = 0;
        let swimPhase = 0;
        let swimMove = 0;
        const wake = new THREE.Group();
        scene.add(wake);
        const wakeRings = [];
        for (let i = 0; i < 3; i++) {
            const mat = new THREE.MeshBasicMaterial({color:0xc9f6ff, transparent:true, opacity:0, depthWrite:false});
            const ripple = new THREE.Mesh(new THREE.RingGeometry(.92,1,48),mat);
            ripple.rotation.x = -Math.PI/2;
            wake.add(ripple);
            wakeRings.push(ripple);
        }
        function animateSwimming(dt, swimming, moving, time, limbs) {
            const blend = 1 - Math.exp(-12 * dt);
            swimBlend += ((swimming ? 1 : 0) - swimBlend) * blend;
            swimMove += ((moving ? 1 : 0) - swimMove) * blend;
            swimPhase += dt * (2.4 + swimMove * 3.6);
            const a = swimBlend;
            const m = swimMove;
            // Голова у поверхности, ноги позади; корпус наклоняется вокруг центра.
            swimBody.rotation.x = a * (.12 + m * 1.25);
            swimBody.rotation.z = a * m * Math.sin(swimPhase) * .09;
            swimBody.position.y = a * (-2.35 + m * 1.15 + Math.sin(swimPhase * 2) * .045);
            swimBody.position.z = -a * m * .95;
            for (let i = 0; i < 2; i++) {
                const phase = swimPhase + i * Math.PI;
                const side = i === 0 ? -1 : 1;
                const arm = limbs[i+2];
                const leg = limbs[i];
                // Полный попеременный гребок, а не шаги бегущего персонажа.
                const stroke = -1.55 - 1.48 * Math.cos(phase);
                arm.rotation.x = THREE.MathUtils.lerp(arm.rotation.x, m * stroke + (1-m)*(-.7 + .25*Math.sin(phase)), a);
                arm.rotation.z = THREE.MathUtils.lerp(arm.rotation.z, side * (-.22 - (1-m)*.55 - .22*Math.sin(phase)), a);
                leg.rotation.x = THREE.MathUtils.lerp(leg.rotation.x, .28*Math.sin(phase*2), a);
                leg.rotation.z = THREE.MathUtils.lerp(leg.rotation.z, 0, a);
            }
            wake.visible = swimming;
            wake.position.set(player.position.x, ocean.position.y + .23, player.position.z);
            for (let i=0; i<wakeRings.length; i++) {
                const t = (time*.65+i/3)%1;
                wakeRings[i].scale.setScalar(.5+t*1.9);
                wakeRings[i].material.opacity = (1-t)*(.16+m*.17);
            }
        }
        function loop() {
            requestAnimationFrame(loop);
            let dt = Math.min(clock.getDelta(), .05);
            if (paused) return;
            if (updateCinematic(dt)) return;
            if (!$('portalPanel').hidden) { renderer.render(scene, camera); return; }
            updateProps(dt);
            updateHazards(dt);
            if (raid) {
                raid.time -= dt;
                if (raid.time <= 0) {
                    raid = null;
                    say('Рейд провален');
                }
            }
            $('raidStatus').textContent = raid ? 'РЕЙД: ' + raid.kills + '/10 · ' + Math.ceil(raid.time) + ' сек.' : 'Фрагменты: ' + state.fragments;
            dodgeRecovery += dt;
            if (dodgeRecovery >= 8) {
                dodgeCharges = Math.min(3, dodgeCharges + 1);
                dodgeRecovery = 0;
            }
            auraRing.rotation.z += dt * 2;
            $('hakiStatus').textContent = 'J: Вооружение ' + (aura ? 'ВКЛ' : 'ВЫКЛ') + ' | K: Наблюдение ' + (observation ? dodgeCharges + '/3' : 'ВЫКЛ');
            if (sailing || state.fruitName !== formName || state.hp <= 0) transformed = false;
            rage = Math.max(0,Math.min(100,rage + dt*(transformed?-1:4)));
            if(rage<=0) transformed=false;
            $('rageStatus').textContent = 'Ярость: '+Math.floor(rage)+' / 100'+(transformed?' | '+formName:'');
            dragon.visible = transformed && formName === 'Дракон';
            fox.visible = false;
            for(const [name,g] of Object.entries(beastForms)) g.visible=transformed && formName===name;
            const fullBody=transformed && !Object.hasOwn(armorForms,formName);
            player.scale.setScalar(transformed ? (formName === 'Будда' ? 2.5 : 1.45) : 1);
            for (const part of humanParts) part.visible = !fullBody;
            updateRaceLook(fullBody, performance.now()/1000);
            for(let i=0;i<formLegs.length;i++) formLegs[i].rotation.x=Math.sin(performance.now()*.009+i*Math.PI)*.25;
            const time = performance.now() * .001;
            dragonWings.forEach((wing, i) => {
                wing.rotation.z = Math.sin(time*7) * .55 * (i ? 1 : -1);
            });
            dragonTail.forEach((segment, i) => {
                segment.position.x = Math.sin(time*4-i*.45)*i*.10;
            });
            if (++waveFrame % 5 === 0) {
                for (let i = 0; i < wavePositions.count; i++) {
                    const x = wavePositions.getX(i);
                    const y = wavePositions.getY(i);
                    wavePositions.setZ(i, .18*Math.sin(x*.13+time*2)+.12*Math.cos(y*.16-time));
                }
                wavePositions.needsUpdate = true;
                ocean.geometry.computeVertexNormals();
            }
            fox.rotation.y = Math.sin(performance.now()*.004)*.15;
            // Плавная смена дня и ночи: полный цикл за 4 минуты.
            const daylight = .5 + .5 * Math.cos(performance.now() / 240000 * Math.PI * 2);
            sun.intensity = .25 + daylight * 1.75;
            scene.background.setHex(0x15264c).lerp(new THREE.Color(0x91d5ff), daylight);
            scene.fog.color.copy(scene.background);
            // Погода меняется плавно; туман не мешает управлению.
            const storm = Math.max(0, Math.sin(time / 45)) ** 6;
            scene.fog.far = 420 - storm * 220;
            scene.background.lerp(new THREE.Color(0x536779), storm * .65);
            scene.fog.color.copy(scene.background);
            sun.intensity *= 1 - storm * .55;
            $('worldStatus').textContent = (daylight > .5 ? 'День' : 'Ночь') + ' · ' + (storm > .5 ? 'Туман' : 'Ясно') + ' | Острова: ' + state.visited.length + '/' + islands.length + ' | Победы: ' + state.worldKills;
            cool -= dt;
            swing = Math.max(0, swing - dt);
            sword.visible = activeSlot !== 0 && state.weapon !== 'Кулаки';
            blade.scale.x = state.weapon === 'Сабля' ? 2 : 1;
            blade.scale.y = state.weapon === 'Клинок дракона' ? 1.8 : state.weapon === 'Кристальный меч' ? 1.4 : 1;
            blade.material.color.setHex(state.weapon === 'Клинок дракона' ? 0xff6633 : state.weapon === 'Кристальный меч' ? 0x66ddff : 0xdde9f5);
            blade.material.emissive.setHex(state.weapon === 'Клинок дракона' ? 0x772200 : state.weapon === 'Кристальный меч' ? 0x225577 : 0);
            secondBlade.visible = state.weapon === 'Двойной клинок';
            sword.rotation.x = -.6 - Math.sin(swing / .35 * Math.PI) * 2.3;
            const limbs = player.userData.limbs;
            const punch = Math.sin(swing / .35 * Math.PI) * 1.9;
            player.rotation.z = Math.sin(swing / .35 * Math.PI) * (combo % 2 ? .14 : -.14);
            limbs[2].rotation.z = swing && combo % 2 ? -.25 : 0;
            limbs[3].rotation.z = swing && !(combo % 2) ? .25 : 0;
            limbs[2].rotation.x = combo % 2 ? -punch : 0;
            limbs[3].rotation.x = combo % 2 ? 0 : -punch;
            spell -= dt;
            let f = Number(!!keys.KeyW) - Number(!!keys.KeyS), r = Number(!!keys.KeyD) - Number(!!keys.KeyA);
            let dir = new THREE.Vector3(r * Math.cos(yaw) - f * Math.sin(yaw), 0, -r * Math.sin(yaw) - f * Math.cos(yaw));
            let running = keys.ShiftRight && state.energy > 1 && dir.length() > 0;
            state.energy = THREE.MathUtils.clamp(state.energy + (running ? -12 : 9) * dt, 0, maxEnergy());
            if (dir.length()) {
                dir.normalize();
                safeMove(dir.clone().multiplyScalar((running ? 12 : 7) * dt * (1 + raceBonus('Кролик') * .12)));
                player.rotation.y = Math.atan2(dir.x, dir.z);
            }
            if (shiftLock && document.pointerLockElement === renderer.domElement && !sailing) {
                player.rotation.y = yaw + Math.PI;
            }
            player.rotation.x = 0;
            const walk = dir.length() ? Math.sin(performance.now() * (running ? .018 : .012)) * .65 : 0;
            limbs[0].rotation.x = walk;
            limbs[1].rotation.x = -walk;
            if (!swing) {
                limbs[2].rotation.x = -walk;
                limbs[3].rotation.x = walk;
            }
            if (sailing) {
                player.position.addScaledVector(dir, 10 * dt);
                for (const island of islands) {
                    const dx = player.position.x - island.x;
                    const dz = player.position.z - island.z;
                    const radius = Math.hypot(dx, dz);
                    if (radius < island.radius + 2 && radius > 0) {
                        player.position.x = island.x + dx / radius * (island.radius + 2);
                        player.position.z = island.z + dz / radius * (island.radius + 2);
                    }
                }
                player.position.y = .15;
                boat.position.set(player.position.x, -.5, player.position.z);
                boat.rotation.y = player.rotation.y;
            } else {
                const island = islands.reduce((a, b) => Math.hypot(player.position.x-a.x, player.position.z-a.z) < Math.hypot(player.position.x-b.x, player.position.z-b.z) ? a : b);
                const dx = player.position.x - island.x;
                const dz = player.position.z - island.z;
                const radius = Math.hypot(dx, dz);
                // Плавание без невидимой границы острова.
                const inWater = !islands.some(i => Math.hypot(player.position.x-i.x, player.position.z-i.z) <= i.radius);
                if (inWater && player.position.y <= .3) {
                    state.hp -= 8 * dt;
                    sword.visible = false;
                    secondBlade.visible = false;
                }
                if (keys.Space && grounded) {
                    vy = 8;
                    grounded = false;
                }
                if (transformed && ['Дракон','Феникс','Газ','Магнит'].includes(formName) && keys.Space) {
                    vy = player.position.y < 14 ? 5 : 0;
                } else {
                    vy -= 20 * dt;
                }
                player.position.y += vy * dt;
                if (player.position.y <= .08) {
                    player.position.y = .08;
                    vy = 0;
                    grounded = true;
                    airJumps = 0;
                }
            }
            const swimmingNow = !sailing && player.position.y <= .3 && !islands.some(i => Math.hypot(player.position.x-i.x, player.position.z-i.z) <= i.radius);
            animateSwimming(dt, swimmingNow && !fullBody, dir.lengthSq() > 0, time, limbs);
            // Не позволяем доплыть до координат другого мира.
            player.position.x = THREE.MathUtils.clamp(player.position.x, activeSea*20000-2500, activeSea*20000+2500);
            player.position.z = THREE.MathUtils.clamp(player.position.z, -3500, 2500);
            for (const e of enemies) {
                if (seaOf(e.zone) !== activeSea) continue;
                if (e.hp <= 0) {
                    e.respawn -= dt;
                    e.deathTime = (e.deathTime || 0) + dt;
                    e.g.rotation.z = Math.min(1, e.deathTime / .65) * Math.PI / 2;
                    e.g.visible = e.deathTime < 1.2;
                    if (e.respawn <= 0) {
                        e.hp = e.maxHp || 50;
                        e.g.visible = true;
                        e.g.rotation.z = 0;
                        e.g.position.copy(e.home);
                    }
                    continue;
                }
                e.freeze = Math.max(0, (e.freeze || 0) - dt);
                if (e.freeze > 0) continue;
                let d = player.position.clone().sub(e.g.position);
                d.y = 0;
                let dist = d.length();
                if (dist < 12 && dist > 1.8) {
                    e.g.position.addScaledVector(d.normalize(), 3 * dt);
                    e.g.rotation.y = Math.atan2(d.x, d.z);
                }
                e.flash = Math.max(0, (e.flash || 0) - dt);
                e.g.rotation.z = e.flash * 1.4;
                const el = e.g.userData.limbs;
                const stride = dist < 12 && dist > 1.8 ? Math.sin(performance.now()*.012)*.6 : 0;
                el[0].rotation.x = stride;
                el[1].rotation.x = -stride;
                el[2].rotation.x = e.attack > .85 ? -1.5 : -stride;
                el[3].rotation.x = stride;
                e.attack -= dt;
                if (dist < 2.3 && e.attack <= 0 && player.position.y < 1.5) {
                    if (observation && dodgeCharges > 0) {
                        dodgeCharges--;
                        impact(player.position.clone(), 0x88ddff, 10);
                        say('Уклонение!');
                    } else {
                        state.hp -= Math.max(1, (e.boss ? 18 : 8) - state.attributes.defense * .5) * (1 - raceBonus('Акула') * .1) * (transformed ? .65 : 1);
                    }
                    e.attack = 1.2;
                }
            }
            for (let i = shots.length - 1; i >= 0; i--) {
                let s = shots[i];
                s.life -= dt;
                s.m.position.addScaledVector(s.v, dt);
                smashProps(s.m.position, 1.2);
                for (const e of enemies) {
                    if (e.hp > 0 && s.m.position.distanceTo(e.g.position.clone().add(new THREE.Vector3(0, 1, 0))) < 1.5) {
                        hit(e, s.damage);
                        state.mastery[state.fruitName] = (state.mastery[state.fruitName] || 0) + 1;
                        save();
                        s.life = 0;
                        break;
                    }
                }
                if (s.life <= 0) {
                    scene.remove(s.m);
                    s.m.geometry.dispose();
                    s.m.material.dispose();
                    shots.splice(i, 1);
                }
            }
            // Первая высадка на каждый остров приносит 25 FC.
            for (let i = 0; i < islands.length; i++) {
                const island = islands[i];
                if (!sailing && !state.visited.includes(i) && Math.hypot(player.position.x - island.x, player.position.z - island.z) < 15) {
                    state.visited.push(i);
                    state.fc += 25;
                    say('Открыт остров: ' + island.name + ' · +25 FC');
                    save();
                }
            }
            updateOceanEvent(dt, time);
            updateAmirRace(dt);
            updateCompanion(dt);
            if (state.hp <= 0) beginDeath(false);
            heldModel.visible = !!state.heldFruit;
            if (state.heldFruit) {
                const heldData = fruits.find(f => f[0] === state.heldFruit);
                if (heldData) heldModel.material.color.setHex(state.skins[state.heldFruit] ? 0xffd700 : heldData[2]);
            }
            $('fcBalance').textContent = 'FC ' + state.fc;
            if (!fruit.visible) spawnTimer -= dt;
            if (!fruit.visible && spawnTimer <= 0) {
                const available = islands.filter((_, i) => seaOf(i)===activeSea && state.level >= zones[i][0]);
                const island = available[Math.floor(Math.random()*available.length)];
                const data = fruits[Math.floor(Math.random()*fruits.length)];
                spawnedName = data[0];
                fruit.material.color.setHex(data[2]);
                fruit.position.set(island.x + 5, .8, island.z + 8);
                fruit.visible = true;
                spawnTimer = 90;
                $('spawnNotice').textContent = 'Появился фрукт: ' + spawnedName + ' • ' + island.name;
                noticeTimer = 12;
            }
            noticeTimer -= dt;
            $('spawnNotice').hidden = noticeTimer <= 0;
            $('skills').textContent = currentSkills().map((n,i)=>'ZXCVF'[i]+' — '+n).join('\n');
            for (let i = effects.length - 1; i >= 0; i--) {
                const effect = effects[i];
                effect.life -= dt;
                const t = Math.max(0, effect.life / effect.total);
                effect.m.scale.setScalar(.2 + effect.radius * (1-t));
                effect.m.material.opacity = t * .55;
                if (effect.life <= 0) {
                    scene.remove(effect.m);
                    effect.m.geometry.dispose();
                    effect.m.material.dispose();
                    effects.splice(i,1);
                }
            }
            fruit.rotation.y += dt;
            fruit.position.y = .8 + Math.sin(performance.now() * .003) * .15;
            const target = player.position.clone().add(new THREE.Vector3(0, 1.4, 0));
            sun.position.copy(player.position).add(new THREE.Vector3(20, 40, 15));
            sun.target.position.copy(player.position);
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life -= dt;
                p.v.y -= dt * 12;
                p.m.position.addScaledVector(p.v, dt);
                if (p.life <= 0) {
                    scene.remove(p.m);
                    p.m.geometry.dispose();
                    p.m.material.dispose();
                    particles.splice(i, 1);
                }
            }
            cameraDistance += (desiredCameraDistance - cameraDistance) * (1 - Math.exp(-12 * dt));
            camera.position.copy(target).add(new THREE.Vector3(
                Math.sin(yaw) * Math.cos(pitch) * cameraDistance,
                Math.sin(pitch) * cameraDistance + 1,
                Math.cos(yaw) * Math.cos(pitch) * cameraDistance
            ));
            if (shiftLock && document.pointerLockElement === renderer.domElement) {
                const shoulder = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(Math.min(1.5, cameraDistance * .18));
                camera.position.add(shoulder);
                camera.lookAt(target.clone().add(shoulder));
            } else {
                camera.lookAt(target);
            }
            camera.updateMatrixWorld();
            for (let i = damageLabels.length - 1; i >= 0; i--) {
                const d = damageLabels[i];
                d.life -= dt;
                d.pos.y += dt * 2;
                const v = d.pos.clone().project(camera);
                d.el.style.left = (v.x * .5 + .5) * innerWidth + 'px';
                d.el.style.top = (-v.y * .5 + .5) * innerHeight + 'px';
                d.el.style.opacity = v.z < 1 ? Math.max(0, d.life / .8) : 0;
                if (d.life <= 0) {
                    d.el.remove();
                    damageLabels.splice(i, 1);
                }
            }
            for (const e of enemies) {
                const v = e.g.position.clone().add(new THREE.Vector3(0, e.boss ? 4.7 : 3.0, 0)).project(camera);
                const visible = e.hp > 0 && e.g.position.distanceTo(player.position) < 35 && v.z > -1 && v.z < 1 && Math.abs(v.x)<1 && Math.abs(v.y)<1;
                e.hpLabel.hidden = !visible;
                if (visible) {
                    e.hpLabel.style.left = (v.x*.5+.5)*innerWidth+'px';
                    e.hpLabel.style.top = (-v.y*.5+.5)*innerHeight+'px';
                    e.hpLabel.textContent = e.name + ' | ' + Math.ceil(e.hp)+' / '+e.maxHp;
                    e.hpLabel.style.setProperty('--hp', Math.max(0,e.hp/e.maxHp*100)+'%');
                }
            }
            const nearest = enemies.filter(e => e.hp > 0 && e.g.position.distanceTo(player.position) < 12).sort((a,b)=>a.g.position.distanceTo(player.position)-b.g.position.distanceTo(player.position))[0];
            $('targetHud').hidden = !nearest;
            if (nearest) {
                $('targetName').textContent = nearest.name + ' · ' + (nearest.boss ? 'БОСС' : zones[nearest.zone][1]) + ' · ' + Math.ceil(nearest.hp) + '/' + nearest.maxHp;
                $('targetHp').style.width = Math.max(0, nearest.hp / nearest.maxHp * 100) + '%';
            }
            const currentIsland = islands.reduce((a,b) => Math.hypot(player.position.x-a.x,player.position.z-a.z) < Math.hypot(player.position.x-b.x,player.position.z-b.z) ? a : b);
            const currentIndex = islands.indexOf(currentIsland);
            const sea = seaOf(currentIndex);
            $('stats').textContent = `${seaNames[sea]} | Уровень ${state.level}/${MAX_LEVEL} | $${state.money} | XP ${state.xp}/${state.level * 50} | ${state.fruit ? state.fruitName : 'Без фрукта'}`;
            $('hp').style.width = Math.max(0, state.hp / maxHP() * 100) + '%';
            $('hpText').textContent = 'HP ' + Math.ceil(Math.max(0,state.hp)) + ' / ' + maxHP();
            $('energy').style.width = state.energy / maxEnergy() * 100 + '%';
            $('energyText').textContent = 'Энергия ' + Math.ceil(state.energy) + ' / ' + maxEnergy();
            $('money').textContent = '$ ' + state.money;
            $('weapon').textContent = 'Оружие: ' + state.weapon;
            const q = zones[state.questZone] || zones[0];
            $('quest').textContent = ['Подойди к жёлтому NPC (E)', `Цель: ${state.questElite ? 'Элитный страж' : q[1]} · ${state.kills}/3`, 'Выполнено! Вернись за наградой'][state.quest] || 'Возьми квест';
            $('questReward').textContent = state.quest ? `Награда: ${q[3]*4*(state.questElite?2:1)} XP · $${q[4]*7*(state.questElite?2:1)}` : 'Нет активного задания';
            if (state.secretQuest) {
                const secretDef = secretQuestDefs.find(item => item.id === state.secretQuest.id);
                if (secretDef) {
                    $('questReward').textContent += `\n✦ ${secretDef.title}: ${state.secretQuest.completed ? 'ГОТОВО — вернись к персонажу' : state.secretQuest.progress + '/' + secretDef.amount}`;
                }
            }
            if (!sailing && islands.some(i => Math.hypot(player.position.x-i.x,player.position.z-i.z)<=i.radius) && state.hp < maxHP()) state.hp = Math.min(maxHP(), state.hp + dt * (1.5 + raceBonus('Ангел') * 1.5));
            updateNavigation();
            refreshTitle();
            renderer.render(scene, camera);
        }
        // Фрукты в руках, хранилище и магазин FC.
        const heldModel = mesh(new THREE.IcosahedronGeometry(.38, 1), 0xff8833, 0, -.95, .38, player.userData.limbs[3]);
        heldModel.visible = false;
        function releaseControls() {
            document.exitPointerLock?.();
            for (const k in keys) keys[k] = false;
        }
        function eatFruit(name) {
            state.fruit = true;
            state.fruitName = name;
            transformed = false;
            selectSlot(0);
            save();
            say('Активирован фрукт: ' + name);
        }
        function openFruitMenu() {
            if (!state.heldFruit) return;
            releaseControls();
            $('fruitMenuTitle').textContent = state.heldFruit + ' — что сделать?';
            $('fruitMenu').hidden = false;
        }
        function finishFruit(action) {
            const name = state.heldFruit;
            if (!name) return;
            if (action === 'drop' && fruit.visible) {
                say('На карте уже есть фрукт. Сначала подбери его.');
                $('fruitMenu').hidden = true;
                return;
            }
            state.heldFruit = null;
            if (action === 'eat') eatFruit(name);
            if (action === 'store') state.storedFruits[name] = (state.storedFruits[name] || 0) + 1;
            if (action === 'drop') {
                spawnedName = name;
                fruit.material.color.setHex(fruits.find(f => f[0] === name)[2]);
                fruit.position.copy(player.position);
                fruit.position.z += 2;
                fruit.visible = true;
            }
            $('fruitMenu').hidden = true;
            save();
        }
        $('eatFruit').onclick = () => finishFruit('eat');
        $('dropFruit').onclick = () => finishFruit('drop');
        $('storeFruit').onclick = () => finishFruit('store');
        $('cancelFruit').onclick = () => $('fruitMenu').hidden = true;
        function renderStored() {
            $('storedFruits').replaceChildren();
            for (const [name, count] of Object.entries(state.storedFruits)) {
                if (!count) continue;
                const b = document.createElement('button');
                b.textContent = name + ' ×' + count + ' — взять в руки';
                b.onclick = () => {
                    if (state.heldFruit) return say('Руки заняты');
                    state.storedFruits[name]--;
                    state.heldFruit = name;
                    save();
                    $('inventory').hidden = true;
                    openFruitMenu();
                };
                $('storedFruits').appendChild(b);
            }
        }
        function openPremium() {
            releaseControls();
            $('inventory').hidden = true;
            $('shop').hidden = true;
            $('premiumShop').hidden = false;
            $('premiumBalance').textContent = 'Баланс: ' + state.fc + ' FC';
            $('premiumGoods').replaceChildren();
            for (const [multiplier, cost] of [[2,500],[3,1200],[5,3000]]) {
                const b = document.createElement('button');
                b.textContent = 'Опыт ×' + multiplier + ((state.xpMultiplier || 1) >= multiplier ? ' — куплено' : ' — навсегда: ' + cost + ' FC');
                b.disabled = (state.xpMultiplier || 1) >= multiplier || state.fc < cost;
                b.onclick = () => {
                    if (state.fc < cost || (state.xpMultiplier || 1) >= multiplier) return;
                    state.fc -= cost;
                    state.xpMultiplier = multiplier;
                    save();
                    openPremium();
                };
                $('premiumGoods').appendChild(b);
            }
            for (const [name, price] of fruits) {
                const cost = Math.max(50, Math.ceil(price / 20));
                const owned = state.permanent.includes(name);
                const b = document.createElement('button');
                b.textContent = name + (owned ? ' — активировать' : ' — навсегда: ' + cost + ' FC');
                b.disabled = !owned && state.fc < cost;
                b.onclick = () => {
                    if (!state.permanent.includes(name)) {
                        if (state.fc < cost) return;
                        state.fc -= cost;
                        state.permanent.push(name);
                    }
                    eatFruit(name);
                    openPremium();
                };
                $('premiumGoods').appendChild(b);
                const skin = document.createElement('button');
                skin.textContent = name + (state.skins[name] ? ' — золотой скин ✓' : ' — золотой скин: 100 FC');
                skin.disabled = !state.skins[name] && state.fc < 100;
                skin.onclick = () => {
                    if (state.skins[name] || state.fc < 100) return;
                    state.fc -= 100;
                    state.skins[name] = true;
                    save();
                    openPremium();
                };
                $('premiumGoods').appendChild(skin);
            }
        }
        $('openPremium').onclick = openPremium;
        $('closePremium').onclick = () => $('premiumShop').hidden = true;
        // Ежедневные награды, промокоды и дополнительные испытания.
        state.challengeClaims = state.challengeClaims || [];
        state.redeemedCodes = state.redeemedCodes || [];
        const challenges = [
            ['Морской путешественник', 10, 200, () => state.visited.length],
            ['Картограф', 40, 600, () => state.visited.length],
            ['Повелитель морей', 83, 1500, () => state.visited.length],
            ['Мастер боя', 500, 1000, () => state.worldKills],
            ['Коллекционер', 10, 500, () => state.permanent.length],
            ['Легендарный уровень', 2800, 2000, () => state.level]
        ];
        function renderChallenges() {
            const list = $('challengeList');
            list.replaceChildren();
            const today = new Date().toDateString();
            const daily = document.createElement('button');
            daily.textContent = state.dailyReward === today ? 'Сегодня уже получено' : 'Ежедневная награда: 100 FC';
            daily.disabled = state.dailyReward === today;
            daily.onclick = () => {
                if (state.dailyReward === today) return;
                state.dailyReward = today;
                state.fc += 100;
                save();
                renderChallenges();
            };
            list.appendChild(daily);
            for (const [name, goal, coins, progress] of challenges) {
                const b = document.createElement('button');
                const claimed = state.challengeClaims.includes(name);
                b.textContent = name + ' · ' + Math.min(goal, progress()) + '/' + goal + ' · ' + coins + ' FC' + (claimed ? ' ✓' : '');
                b.disabled = claimed || progress() < goal;
                b.onclick = () => {
                    if (state.challengeClaims.includes(name) || progress() < goal) return;
                    state.challengeClaims.push(name);
                    state.fc += coins;
                    save();
                    renderChallenges();
                };
                list.appendChild(b);
            }
        }
        $('openChallenges').onclick = () => {
            releaseControls();
            $('challenges').hidden = false;
            renderChallenges();
        };
        $('closeChallenges').onclick = () => $('challenges').hidden = true;
        $('redeemCode').onclick = () => {
            const code = $('promoCode').value.trim().toUpperCase();
            const codes = { UPDATE20: 500, THREESEAS: 200, FRUITLEGENDS: 100, AMIRRACE: 1000, UPDATE206: 500, LEGEND2026: 750, PROFILE209: 500, UPDATE100: 1500, WINTER2026: 1200, SECRETISLAND: 900, DRAGONKING: 2000, FREEFRUIT: 750, NEWYEAR2027: 2027 };
            if (!Object.hasOwn(codes, code) || state.redeemedCodes.includes(code)) {
                $('challengeMessage').textContent = 'Код неверный или уже использован.';
                return;
            }
            state.redeemedCodes.push(code);
            state.fc += codes[code];
            $('challengeMessage').textContent = '+' + codes[code] + ' FC!';
            save();
            renderChallenges();
        };

        // Титулы и локализация интерфейса.
        const translations = [["Выполнено! Вернись за наградой", "Complete! Return for reward", "Bajarildi! Mukofotga qayting"], ["Перманентные фрукты и скины", "Permanent fruits and skins", "Doimiy mevalar va skinlar"], ["Подойди к жёлтому NPC (E)", "Approach yellow NPC (E)", "Sariq NPC yoniga boring (E)"], ["Три моря. Одна легенда.", "Three seas. One legend.", "Uch dengiz. Bir afsona."], ["Чувствительность мыши", "Mouse sensitivity", "Sichqoncha sezgirligi"], ["Нет активного задания", "No active quest", "Faol vazifa yo‘q"], ["Награды и достижения", "Rewards and achievements", "Mukofotlar va yutuqlar"], ["Рейды и пробуждение", "Raids and awakening", "Reydlar va uyg‘onish"], ["Инвентарь / Статы", "Inventory / Stats", "Inventar / Statlar"], ["Хранилище фруктов", "Fruit storage", "Mevalar ombori"], ["Сбросить прогресс", "Reset progress", "Jarayonni tiklash"], ["Количество очков", "Points to add", "Ballar soni"], ["Пробудить фрукт", "Awaken fruit", "Mevani uyg‘otish"], ["Характеристики", "Stats", "Xususiyatlar"], ["Награды и коды", "Rewards and codes", "Mukofotlar va kodlar"], ["Боевые стили", "Fighting styles", "Jang uslublari"], ["Возьми квест", "Accept a quest", "Vazifani oling"], ["Активировать", "Redeem", "Faollashtirish"], ["В инвентарь", "Store", "Saqlash"], ["До свидания", "Goodbye", "Xayr"], ["Экипировать", "Equip", "Jihozlash"], ["Снять титул", "Remove title", "Unvonni yechish"], ["Начать рейд", "Start raid", "Reydni boshlash"], ["Без фрукта", "No fruit", "Mevasiz"], ["Инвентарь", "Inventory", "Inventar"], ["Настройки", "Settings", "Sozlamalar"], ["Громкость", "Volume", "Ovoz"], ["Фрагменты", "Fragments", "Parchalar"], ["Выкинуть", "Drop", "Tashlash"], ["Промокод", "Promo code", "Promokod"], ["Эволюция", "Evolution", "Evolyutsiya"], ["Закрыть", "Close", "Yopish"], ["Графика", "Graphics", "Grafika"], ["Высокая", "High", "Yuqori"], ["Магазин", "Shop", "Do‘kon"], ["Уровень", "Level", "Daraja"], ["Энергия", "Energy", "Energiya"], ["ЗАДАНИЕ", "QUEST", "VAZIFA"], ["Награда", "Reward", "Mukofot"], ["Открыто", "Unlocked", "Ochildi"], ["Острова", "Islands", "Orollar"], ["Играть", "Play", "O‘ynash"], ["Низкая", "Low", "Past"], ["Компас", "Compass", "Kompas"], ["Оружие", "Weapon", "Qurol"], ["Съесть", "Eat", "Yeyish"], ["Отмена", "Cancel", "Bekor qilish"], ["Титулы", "Titles", "Unvonlar"], ["Кулаки", "Fists", "Mushtlar"], ["Победы", "Wins", "G‘alabalar"], ["Баланс", "Balance", "Balans"], ["Туман", "Fog", "Tuman"], ["Море", "Sea", "Dengiz"], ["Цель", "Goal", "Maqsad"], ["Раса", "Race", "Irq"], ["День", "Day", "Kun"], ["Ночь", "Night", "Tun"], ["Ясно", "Clear", "Ochiq"]];
        const language = () => ['ru','en','uz'].includes(state.language) ? state.language : 'ru';
        const tr = (value) => {
            if (language() === 'ru') return value;
            for (const [ru,en,uz] of translations) value = value.split(ru).join(language() === 'en' ? en : uz);
            return value;
        };
        const originalText = new WeakMap();
        const translateNode = node => {
            if (node.nodeType === 3 && node.parentElement && !node.parentElement.closest('script,style')) {
                const old = originalText.get(node);
                const raw = old && old.output === node.data ? old.raw : node.data;
                const output = tr(raw);
                originalText.set(node,{raw,output});
                if (node.data !== output) node.data = output;
            } else if (node.nodeType === 1 && !node.matches('script,style')) {
                for (const child of node.childNodes) translateNode(child);
            }
        };
        const observer = new MutationObserver(records => {
            for (const record of records) {
                if (record.type === 'characterData') translateNode(record.target);
                else for (const node of record.addedNodes) translateNode(node);
            }
        });
        $('language').value = language();
        $('language').onchange = () => {
            state.language = $('language').value;
            document.documentElement.lang = language();
            translateNode(document.body);
            save();
            if (!$('titlesPanel').hidden) renderTitles();
        };
        translateNode(document.body);
        observer.observe(document.body,{subtree:true,childList:true,characterData:true});
        const titles = [];
        function titleSeries(key, goals, names, progress) {
            goals.forEach((goal,i)=>titles.push({id:key+i,goal,names:names[i],progress, color:['#ffffff','#75e4ff','#bc91ff','#ffd76a','#ff8585'][i]}));
        }
        titleSeries("level", [1, 100, 700, 1500, 2800], [["Новичок", "Beginner", "Boshlovchi"], ["Ученик", "Apprentice", "Shogird"], ["Мореплаватель", "Sailor", "Dengizchi"], ["Грандмастер", "Grandmaster", "Usta"], ["Легенда", "Legend", "Afsona"]], () => state.level);
        titleSeries("kills", [10, 100, 500, 1000, 5000], [["Боец", "Fighter", "Jangchi"], ["Охотник", "Hunter", "Ovchi"], ["Ветеран", "Veteran", "Veteran"], ["Бессмертный", "Immortal", "O‘lmas"], ["Повелитель боя", "Battle Lord", "Jang hukmdori"]], () => state.worldKills);
        titleSeries("money", [1000, 10000, 100000, 1000000, 10000000], [["Торговец", "Trader", "Savdogar"], ["Купец", "Merchant", "Tijoratchi"], ["Богач", "Rich", "Boy"], ["Миллионер", "Millionaire", "Millioner"], ["Магнат", "Tycoon", "Magnat"]], () => state.money);
        titleSeries("islands", [1, 10, 25, 40, 83], [["Странник", "Wanderer", "Sayyoh"], ["Путешественник", "Traveler", "Sayohatchi"], ["Картограф", "Cartographer", "Xaritachi"], ["Исследователь", "Explorer", "Tadqiqotchi"], ["Повелитель морей", "Sea Lord", "Dengiz hukmdori"]], () => state.visited.length);
        titleSeries("buttons", [1, 10, 50, 100, 249], [["Любопытный", "Curious", "Qiziquvchan"], ["Искатель", "Seeker", "Izlovchi"], ["Детектив", "Detective", "Detektiv"], ["Хранитель тайн", "Secret Keeper", "Sir saqlovchi"], ["Тайный король", "Secret King", "Sirlar qiroli"]], () => state.houseRewards.length);
        titleSeries("perm", [1, 5, 10, 20, 29], [["Покупатель", "Buyer", "Xaridor"], ["Любитель фруктов", "Fruit Fan", "Meva muxlisi"], ["Коллекционер", "Collector", "Kolleksioner"], ["Мастер фруктов", "Fruit Master", "Meva ustasi"], ["Король фруктов", "Fruit King", "Meva qiroli"]], () => state.permanent.length);
        titleSeries("skins", [1, 5, 10, 20, 29], [["Модник", "Fashionista", "Moda ishqibozi"], ["Стилист", "Stylist", "Stilist"], ["Золотой боец", "Golden Fighter", "Oltin jangchi"], ["Золотой мастер", "Golden Master", "Oltin usta"], ["Золотая легенда", "Golden Legend", "Oltin afsona"]], () => Object.keys(state.skins).length);
        titleSeries("beast", [1, 5, 10, 25, 50], [["Морской убийца", "Sea Slayer", "Dengiz ovchisi"], ["Охотник моря", "Sea Hunter", "Dengiz jangchisi"], ["Гроза чудовищ", "Monster Bane", "Maxluqlar dahshati"], ["Морской чемпион", "Sea Champion", "Dengiz chempioni"], ["Ужас океана", "Ocean Terror", "Okean dahshati"]], () => state.beastWins || 0);
        titleSeries("lev", [1, 3, 5, 10, 25], [["Убийца Левиафана", "Leviathan Slayer", "Leviafan ovchisi"], ["Ледяной охотник", "Ice Hunter", "Muz ovchisi"], ["Гроза глубин", "Depth Bane", "Tub dahshati"], ["Владыка глубин", "Depth Lord", "Tub hukmdori"], ["Легенда океана", "Ocean Legend", "Okean afsonasi"]], () => state.leviathanWins || 0);
        titleSeries("extra", [1, 2, 3, 4, 5], [["Ученик заданий", "Quest Apprentice", "Vazifa shogirdi"], ["Мастер заданий", "Quest Master", "Vazifa ustasi"], ["Герой островов", "Island Hero", "Orollar qahramoni"], ["Повелитель драконов", "Dragon Lord", "Ajdar hukmdori"], ["Мастер рас", "Race Master", "Irqlar ustasi"]], () => 0);
        for (let i=0;i<5;i++) {
            const t = titles[45+i];
            t.goal = i<3 ? [5, 25, 83][i] : 1;
            t.progress = i<3 ? () => state.completed.length : i===3 ? () => Number(state.fruitName==='Дракон' || state.permanent.includes('Дракон')) : () => Number(state.raceStage===4);
        }
        state.unlockedTitles = state.unlockedTitles || [];
        const titleName = t => t.names[['ru','en','uz'].indexOf(language())];
        const titleCanvas = document.createElement('canvas');
        titleCanvas.width=512; titleCanvas.height=160;
        const titleTexture = new THREE.CanvasTexture(titleCanvas);
        const titleSprite = new THREE.Sprite(new THREE.SpriteMaterial({map:titleTexture,transparent:true,depthTest:false}));
        titleSprite.scale.set(6,1.875,1);
        player.add(titleSprite);
        let lastTitle = '';
        let nextTitleCheck = 0;
        function refreshTitle() {
            if (performance.now()>nextTitleCheck) {
                nextTitleCheck=performance.now()+1000;
                let changed=false;
                for (const t of titles) if (t.progress()>=t.goal && !state.unlockedTitles.includes(t.id)) {state.unlockedTitles.push(t.id);changed=true;}
                if (changed) save();
            }
            const t=titles.find(t=>t.id===state.equippedTitle && state.unlockedTitles.includes(t.id));
            titleSprite.visible = true;
            titleSprite.position.y = 4.1;
            const playerName = profiles.find(p => p.id === profileId)?.name || 'Игрок';
            const name = t ? titleName(t) : '';
            const signature = JSON.stringify([playerName, name]);
            if (lastTitle === signature) return;
            lastTitle = signature;
            const ctx = titleCanvas.getContext('2d');
            ctx.clearRect(0, 0, 512, 160);
            ctx.font = 'bold 34px Arial';
            ctx.textAlign = 'center';
            ctx.strokeStyle = '#17121f';
            ctx.lineWidth = 7;
            ctx.strokeText(playerName, 256, 58, 490);
            ctx.fillStyle = '#ffffff';
            ctx.fillText(playerName, 256, 58, 490);
            if (t) {
                ctx.strokeText(name, 256, 112, 490);
                ctx.fillStyle = t.color;
                ctx.fillText(name, 256, 112, 490);
            }
            titleTexture.needsUpdate = true;
        }
        function renderTitles() {
            refreshTitle();
            const list=$('titleList');list.replaceChildren();
            const remove=document.createElement('button');remove.textContent='Снять титул';remove.onclick=()=>{state.equippedTitle=null;save();renderTitles();};list.appendChild(remove);
            for (const t of titles) {
                const b=document.createElement('button');
                const unlocked=state.unlockedTitles.includes(t.id);
                b.textContent=titleName(t)+' · '+Math.min(t.goal,t.progress())+'/'+t.goal+(state.equippedTitle===t.id?' ✓':'');
                b.style.color=t.color;b.disabled=!unlocked;
                b.onclick=()=>{state.equippedTitle=t.id;save();renderTitles();};list.appendChild(b);
            }
        }
        $('openTitles').onclick=()=>{releaseControls();$('titlesPanel').hidden=false;renderTitles();};
        $('closeTitles').onclick=()=>{$('titlesPanel').hidden=true;};

        // Амир — постоянный напарник. Награды проходят через обычную систему hit().
        const companion = person(0x168d75);
        companion.position.copy(player.position).add(new THREE.Vector3(2,0,1));
        const companionCanvas = document.createElement('canvas');
        companionCanvas.width = 256; companionCanvas.height = 64;
        const companionTexture = new THREE.CanvasTexture(companionCanvas);
        const companionTag = new THREE.Sprite(new THREE.SpriteMaterial({map:companionTexture, depthTest:false}));
        companionTag.position.y = 3.1; companionTag.scale.set(4,1,1); companion.add(companionTag);
        let companionHP = maxHP(), companionAttack = 0, deathScene = null, dialogueActor = null;
        const cinema = document.createElement('div');
        cinema.id = 'cinema'; cinema.hidden = true; document.body.appendChild(cinema);
        // Напарник вызывается вручную; в гонке он не помогает игроку.
        let amirEnabled = false;
        companion.visible = false;
        let amirRace = null;
        $('toggleAmir').onclick = () => {
            if (amirRace) return say('Амир участвует в гонке');
            amirEnabled = !amirEnabled;
            companion.visible = amirEnabled;
            if (amirEnabled) {
                companionHP = maxHP();
                companion.position.copy(player.position).add(new THREE.Vector3(2,0,1));
            }
            $('toggleAmir').textContent = amirEnabled ? 'Отключить Амира' : 'Вызвать Амира';
        };
        $('startAmirRace').onclick = () => {
            if (amirRace || paused || deathScene) return;
            if (state.level > MAX_LEVEL - 5) return say('Для гонки нужно иметь возможность поднять 5 уровней');
            amirRace = {start:state.level, elapsed:0};
            companion.visible = false;
            $('toggleAmir').disabled = true;
            $('startAmirRace').disabled = true;
            $('amirRaceStatus').hidden = false;
            $('amirRaceStatus').textContent = 'Ты: 0/5 · Амир: 0/5';
        };
        function updateAmirRace(dt) {
            if (!amirRace) return;
            amirRace.elapsed += dt;
            const mine = Math.min(5, state.level - amirRace.start);
            const rival = Math.min(5, Math.floor(amirRace.elapsed / 25));
            $('amirRaceStatus').textContent = 'Ты: '+mine+'/5 · Амир: '+rival+'/5';
            if (mine < 5 && rival < 5) return;
            if (mine === 5) {
                state.fc += 10000;
                state.money += 1000000;
                $('amirRaceStatus').textContent = 'Победа! +10 000 FC · $1 000 000';
                save();
            } else {
                $('amirRaceStatus').textContent = 'Амир победил! Попробуй снова.';
            }
            amirRace = null;
            companion.visible = amirEnabled;
            $('toggleAmir').disabled = false;
            $('startAmirRace').disabled = false;
        }
        function updateCompanion(dt) {
            if (!amirEnabled || amirRace) return;
            const limit = maxHP();
            companionHP = Math.min(limit, companionHP + dt * 2);
            const ctx = companionCanvas.getContext('2d');
            ctx.clearRect(0,0,256,64); ctx.fillStyle='#102238'; ctx.fillRect(0,0,256,64);
            ctx.fillStyle='#45e0a2'; ctx.fillRect(0,52,256*Math.max(0,companionHP/limit),12);
            ctx.fillStyle='white'; ctx.font='bold 22px Arial'; ctx.textAlign='center'; ctx.fillText('Амир · '+Math.ceil(companionHP)+' HP',128,34); companionTexture.needsUpdate=true;
            const distance = companion.position.distanceTo(player.position);
            if (distance > 24 || sailing) { companion.position.copy(player.position).add(new THREE.Vector3(1.5,0,0)); return; }
            const target = enemies.filter(e=>e.hp>0 && seaOf(e.zone)===activeSea && e.g.position.distanceTo(player.position)<9 && (!state.quest || (e.zone===state.questZone && !!e.elite===!!state.questElite))).sort((a,b)=>a.g.position.distanceTo(companion.position)-b.g.position.distanceTo(companion.position))[0];
            const goal = target ? target.g.position : player.position.clone().add(new THREE.Vector3(2,0,1));
            const dir = goal.clone().sub(companion.position); dir.y=0;
            const dist = dir.length();
            const moving = dist > (target?1.8:1);
            if (moving) {
                dir.normalize(); companion.rotation.y=Math.atan2(dir.x,dir.z);
                const next=companion.position.clone().addScaledVector(dir,Math.min(dist,dt*8));
                if (!solids.some(b=>Math.abs(next.x-b.x)<b.w && Math.abs(next.z-b.z)<b.d && next.y<b.h && next.y+1.7>(b.bottom||0))) companion.position.copy(next);
            }
            companion.position.y=player.position.y;
            companionAttack-=dt;
            const limbs=companion.userData.limbs;
            limbs[0].rotation.x=moving?Math.sin(performance.now()*.012)*.65:0;
            limbs[1].rotation.x=-limbs[0].rotation.x;
            limbs[3].rotation.x=companionAttack>.55?-1.5:0;
            if(target && dist<2.5 && companionAttack<=0){
                companionAttack=.9;
                hit(target,Math.max(20, state.level*12+state.attributes.melee*35));
                if(target.hp>0) companionHP-=Math.max(8,target.maxHp*.012);
            }
            if(companionHP<=0 && state.hp>0) beginDeath(true);
        }
        function beginDeath(isCompanion) {
            if(deathScene) return;
            releaseControls();
            $('questDialog').hidden=true;
            deathScene={time:0, actor:isCompanion?companion:player, isCompanion};
            cinema.hidden=false;
            cinema.textContent=!amirEnabled || amirRace ? 'Возрождение…' : isCompanion?'Амир: Не сдавайся! Мы ещё вернёмся…':'Амир: Держись, друг! Наше приключение не закончено.';
        }
        function updateCinematic(dt) {
            if(deathScene){
                const d=deathScene; d.time+=dt;
                d.actor.rotation.z=Math.min(1,d.time/.8)*Math.PI/2;
                const focus=d.actor.position.clone().add(new THREE.Vector3(0,1,0));
                camera.position.lerp(focus.clone().add(new THREE.Vector3(5,3,5)),.08); camera.lookAt(focus);
                renderer.render(scene,camera);
                if(d.time>=3.2){
                    // Возрождение без сброса квеста или переноса на первый остров.
                    player.rotation.z = 0;
                    companion.rotation.z = 0;
                    state.hp = maxHP();
                    state.energy = maxEnergy();
                    companionHP = maxHP();
                    if (!sailing && !islands.some((island, index) => seaOf(index) === activeSea && Math.hypot(player.position.x - island.x, player.position.z - island.z) <= island.radius)) {
                        const port = islands.filter((island, index) => seaOf(index) === activeSea).reduce((a, b) => Math.hypot(player.position.x-a.x, player.position.z-a.z) < Math.hypot(player.position.x-b.x, player.position.z-b.z) ? a : b);
                        player.position.set(port.x, .08, port.z + 10);
                    }
                    vy = 0;
                    companion.position.copy(player.position).add(new THREE.Vector3(2,0,1));
                    deathScene=null; cinema.hidden=true; save(); say(amirEnabled && !amirRace ? 'Амир: Продолжаем приключение!' : 'Продолжаем приключение!');
                }
                return true;
            }
            if(!$('questDialog').hidden && dialogueActor){
                const focus=player.position.clone().lerp(dialogueActor.position,.5).add(new THREE.Vector3(0,1.4,0));
                camera.position.lerp(focus.clone().add(new THREE.Vector3(5,2.5,5)),.08); camera.lookAt(focus);
                renderer.render(scene,camera); return true;
            }
            return false;
        }

        // Статические объекты и NPC распределяются по отдельным группам сцен.
        const shared = new Set([ocean, player, companion, boat, fruit, serpent, sun, sun.target]);
        for (const obj of [...scene.children]) {
            if (shared.has(obj) || obj.isLight) continue;
            const sea = Math.max(0, Math.min(2, Math.round(obj.position.x / 20000)));
            seaGroups[sea].add(obj);
        }
        scene.add(seaGroups[0]);
        const savedSea = Number(state.sea) || 0;
        if (savedSea > 0 && savedSea < 3 && state.level >= seaLevels[savedSea]) travelSea(savedSea);
        loop();
        document.getElementById("loading").remove();
    } catch (error) {
        document.getElementById("loading").style.display = "grid";
        document.getElementById("loading").textContent = "Ошибка игры: " + error.message;
        console.error(error);
    }
}
