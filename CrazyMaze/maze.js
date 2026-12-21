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
    const angleOfView = 40;
    const aspectRatio = canvas.clientWidth / canvas.clientHeight;
    const nearPlane = 0.1;
    const farPlane = 100;
    const camera = new THREE.PerspectiveCamera(
        angleOfView,
        aspectRatio,
        nearPlane,
        farPlane
    ); 
    camera.position.set(-1, 50, 0);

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
        
         
        cubes[0].position.set(-1, 1, -1);
        cubes[1].position.set( 0, 1, -1);
        cubes[2].position.set(-1, 1,  0);
        cubes[3].position.set( 1, 1, -1);
        cubes[4].position.set(-1, 1,  1);
        cubes[5].position.set( 1, 1,  1);
        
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
    eckpunkte[0].position.set(0, 0, 0);
    eckpunkte[1].position.set(18, 0, 0);
    eckpunkte[1].rotation.y = 4.71; //links oben 
    eckpunkte[2].position.set(0, 0, 18);
    eckpunkte[2].rotation.y = 1.57; //rechts unten
    eckpunkte[3].position.set(18, 0, 18);
    eckpunkte[3].rotation.y = 3.14; //rechts oben
    scene.add(...eckpunkte);
    

    //erstellen der Wandteile
    
    function createT(richtung ) {
        createEckpunkte();

        eckpunkte[eckpunkte.length - 1].remove(eckpunkte[eckpunkte.length - 1].children[1]); // Entfernt die erste Box
        if(richtung == "links"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 4.71; //links oben
        }
        if(richtung == "oben"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 3.14; //rechts unten
        }
        if(richtung == "rechts"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 1.57; //rechts oben
        }

        return eckpunkte[eckpunkte.length - 1];

    }

    function createN(charakter){
        createEckpunkte();    
        eckpunkte[eckpunkte.length - 1].remove(eckpunkte[eckpunkte.length - 1].children[3]); // Entfernt die erste Box

        if(charakter == "links"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 4.71; //links oben
        }
        if(charakter == "oben"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 3.14; //rechts unten
        }
        if(charakter == "unten"){
        }
        if(charakter == "rechts"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 1.57; //rechts oben
        }

        return eckpunkte[eckpunkte.length - 1];

    }
    function createU(charakter){
        createEckpunkte();    
        var cube = createCube();
        cube.position.set(1, 1, 0); // Setzt die Position des Würfels
        eckpunkte[eckpunkte.length - 1].add(cube); 

        if(charakter == "links"){
        }
        if(charakter == "oben"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 4.71; //rechts unten
        }
        if(charakter == "unten"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 1.57; //rechts oben
        }
        if(charakter == "rechts"){
            eckpunkte[eckpunkte.length - 1].rotation.y = 3.14; //rechts oben
        }

        return eckpunkte[eckpunkte.length - 1];

    }
    function createXFree(){
        createEckpunkte();    
        eckpunkte[eckpunkte.length - 1].remove(eckpunkte[eckpunkte.length - 1].children[2]); // Entfernt die zweite Box
        eckpunkte[eckpunkte.length - 1].remove(eckpunkte[eckpunkte.length - 1].children[1]); // Entfernt die dritte Box
        return eckpunkte[eckpunkte.length - 1];

    }
    
    /*
    const leftLine = createcubeLine();
    leftLine.position.set(2, 1, -1);
    scene.add(leftLine);

    const rightLine = createcubeLine();
    rightLine.position.set(2, 1, 19);
    scene.add(rightLine);

    const topLine = createcubeLine();
    topLine.rotation.y = 1.57;
    topLine.position.set(19, 1, 16);
    scene.add(topLine);

    const bottomLine = createcubeLine();
    bottomLine.rotation.y = 1.57;
    bottomLine.position.set(-1, 1, 16);
    scene.add(bottomLine);  
                  
    */        
   function zufallsRichtung() {
    return richtungen[Math.floor(Math.random() * richtungen.length)];
}

function zufallsTeil(richtung) {
    const teil = teile[Math.floor(Math.random() * teile.length)];
    return teil(richtung);      
}                     
    const richtungen = ["links", "oben", "unten", "rechts"];
    const teile = [createT, createU, createN];
    const labyrinth = [
    [zufallsTeil("links"),zufallsTeil("links"),zufallsTeil("links"),zufallsTeil("links"),zufallsTeil("links")],
    [createN("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), createN('oben')],
    [createN("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), createN('oben')],
    [createU("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), createU('oben')],
    [createT("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), createT('oben')],
    [createU("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), createT('oben')],
    [zufallsTeil("rechts"),zufallsTeil("rechts"),zufallsTeil("rechts"),zufallsTeil("rechts"),zufallsTeil("rechts")],
];
    //reihe0     
    for (let i = 0; i < labyrinth[0].length; i++) {
        labyrinth[0][i].position.set(i * 3 +3, 0, 0);
        scene.add(labyrinth[0][i]);
    }   
    

            //reihe1
    for (let i = 0; i < labyrinth[1].length; i++) {
        labyrinth[1][i].position.set(i * 3 , 0, 3);
        scene.add(labyrinth[1][i]);
    }
    //reihe2
    for (let i = 0; i < labyrinth[2].length; i++) {
        labyrinth[2][i].position.set(i * 3 , 0, 6);
        scene.add(labyrinth[2][i]);
    }
    //reihe3
    for (let i = 0; i < labyrinth[3].length; i++) {
        labyrinth[3][i].position.set(i * 3 , 0, 9);
        scene.add(labyrinth[3][i]);
    }
    //reihe4
    for (let i = 0; i < labyrinth[4].length; i++) {
        labyrinth[4][i].position.set(i * 3 , 0, 12);
        scene.add(labyrinth[4][i]);
    }
    //reihe5
    for (let i = 0; i < labyrinth[5].length; i++) {
        labyrinth[5][i].position.set(i * 3 , 0, 15);
        scene.add(labyrinth[5][i]);
    }
    //reihe6
    for (let i = 0; i < labyrinth[6].length; i++) {
        labyrinth[6][i].position.set(i * 3 +3, 0, 18);
        scene.add(labyrinth[6][i]);
    }
    
                                                               

                            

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
       

        

        //light.position.x = 20*Math.cos(time);
        //light.position.y = 20*Math.sin(time);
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