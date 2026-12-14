main();

function main() {
    // create context
    const canvas = document.querySelector("#c");
    const gl = new THREE.WebGLRenderer({
        canvas,
        antialias: true
    });
    gl.shadowMap.enabled = true;

    // create camera
    const angleOfView = 55;
    const aspectRatio = canvas.clientWidth / canvas.clientHeight;
    const nearPlane = 0.1;
    const farPlane = 100;
    const camera = new THREE.PerspectiveCamera(
        angleOfView,
        aspectRatio,
        nearPlane,
        farPlane
    );
    camera.position.set(-40, 15, 0);

    var stats = initStats();
   


    // create the scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0.3, 0.5, 0.8);
    const fog = new THREE.Fog("grey", 1,90);
    scene.fog = fog;

    // GEOMETRY
    //create 3x3 cube board
    //Methoden: Create Bausteine für 3x3
   

    function createCube() {
        const cube = new THREE.BoxGeometry(1, 1, 1);
    
        const cubeMaterial = new THREE.MeshStandardMaterial({
            color: 0x00ff00,
            roughness: 0.5,
            metalness: 0.5
        });
        const cubeMesh = new THREE.Mesh(cube, cubeMaterial);

        return cubeMesh;
    }

    
    
    var eckpunkte = [];
    
    function createEckpunkte() {
        var cubes = [];
        for (let i = 0; i < 6; i++) {
            var cubeMaterial = createCube();
            cubes.push(cubeMaterial);
        }
        
         
        cubes[0].position.set(0, 1, 0);
        cubes[1].position.set(1, 1, 0);
        cubes[2].position.set(0, 1, 1);
        cubes[3].position.set(2, 1, 0);
        cubes[4].position.set(0, 1, 2);
        cubes[5].position.set(2, 1, 2);
        
        const cubeGroup = new THREE.Group();
        for (let i = 0; i < cubes.length; i++) {
            cubeGroup.add(cubes[i]);
        }

        eckpunkte.push(cubeGroup);

    }
    //3x3 und das 3x3
    //erstellen der Eckpunkte des Labyrinths
    createEckpunkte();
    createEckpunkte();
    createEckpunkte();
    createEckpunkte();
    eckpunkte[1].position.set(8, 0, 0);
    eckpunkte[1].rotation.y = 4.71; //links oben 
    eckpunkte[2].position.set(0, 0, 8);
    eckpunkte[2].rotation.y = 1.57; //rechts unten
    eckpunkte[3].position.set(8, 0, 8);
    eckpunkte[3].rotation.y = 3.14; //rechts oben
    scene.add(...eckpunkte);
    

    //erstellen der Wandteile
    //immer 1,2,3 oder 4 entfernen oder 1 und 2 
    createEckpunkte();
    eckpunkte[4].position.set(5, 0, 0);
    eckpunkte[4].rotation.y = 4.71; 
    eckpunkte[4].remove(eckpunkte[4].children[1]);

    scene.add(eckpunkte[4]);





   

    // Create the upright plane
    const planeWidth = 256;
    const planeHeight =  128;
    const planeGeometry = new THREE.PlaneGeometry(
        planeWidth,
        planeHeight
    );

    // MATERIALS
    const textureLoader = new THREE.TextureLoader();

   

    
    const planeTextureMap = textureLoader.load('textures/pebbles.jpg');
    planeTextureMap.wrapS = THREE.RepeatWrapping;
    planeTextureMap.wrapT = THREE.RepeatWrapping;
    planeTextureMap.repeat.set(16, 16);
    //planeTextureMap.magFilter = THREE.NearestFilter;
    planeTextureMap.minFilter = THREE.NearestFilter;
    planeTextureMap.anisotropy = gl.getMaxAnisotropy();
    const planeNorm = textureLoader.load('textures/pebbles_normal.png');
    planeNorm.wrapS = THREE.RepeatWrapping;
    planeNorm.wrapT = THREE.RepeatWrapping;
    planeNorm.minFilter = THREE.NearestFilter;
    planeNorm.repeat.set(16, 16);
    const planeMaterial = new THREE.MeshStandardMaterial({
        map: planeTextureMap,
        side: THREE.DoubleSide,
        normalMap: planeNorm 
    });

    // MESHES


   

    const plane = new THREE.Mesh(planeGeometry, planeMaterial);
    plane.rotation.x = Math.PI / 2;
    plane.receiveShadow = true;
    scene.add(plane);

    //LIGHTS
    const color = 0xffffff;
    const intensity = .7;
    const light = new THREE.DirectionalLight(color, intensity);
    light.target = plane;
    light.position.set(0, 30, 30);
    light.castShadow = true;
    scene.add(light);
    scene.add(light.target);

    const ambientColor = 0xffffff;
    const ambientIntensity = 0.2;
    const ambientLight = new THREE.AmbientLight(ambientColor, ambientIntensity);
    ambientLight.castShadow = true;
    scene.add(ambientLight);

    
    

    
    var trackballControls = initTrackballControls(camera, gl);
    var clock = new THREE.Clock();

    var controls = new function () {
            this.rotY1 = 0;
            this.rotZ1 = 0;
            this.rotZ2 = 0;
            this.rotZ3 = 0;
        };

    var gui = new dat.GUI();
    gui.add(controls, 'rotY1', 0, 2 * Math.PI);
    gui.add(controls, 'rotZ1', 0, 2 * Math.PI);
    gui.add(controls, 'rotZ2', 0, 2 * Math.PI);
    gui.add(controls, 'rotZ3', 0, 2 * Math.PI);

    
   
    // DRAW
    function draw(time){
        time *= 0.001;
        //update stats and controls
        trackballControls.update(clock.getDelta());
        stats.update();
        if (resizeGLToDisplaySize(gl)) {
            const canvas = gl.domElement;
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
        }
       

        

        light.position.x = 20*Math.cos(time);
        light.position.y = 20*Math.sin(time);
        gl.render(scene, camera);
        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

// UPDATE RESIZE
function resizeGLToDisplaySize(gl) {
    const canvas = gl.domElement;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const needResize = canvas.width != width || canvas.height != height;
    if (needResize) {
        gl.setSize(width, height, false);
    }
    return needResize;
} 