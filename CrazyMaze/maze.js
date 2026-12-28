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
    const farPlane = 1000;
    const camera = new THREE.PerspectiveCamera(
        angleOfView,
        aspectRatio,
        nearPlane,
        farPlane
    ); 
    camera.position.set(0, 50, 0); 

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
    
    
    
    function createEckpunkte(richtung) {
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
        if (richtung =='linksOben'){
                    cubeGroup.rotation.y =4.71;
                }
        if (richtung =='rechtsOben'){
                    cubeGroup.rotation.y =3.14;
                }
        if (richtung =='rechtsUnten'){
                    cubeGroup.rotation.y =1.57;
                }
        
        
        return cubeGroup;
        

    }
    

    //erstellen der Wandteile
    
    function createT(richtung ) {
        var gruppe = createEckpunkte();

        gruppe.remove(gruppe.children[1]); // Entfernt die erste Box
        if(richtung == "links"){
            gruppe.rotation.y = 4.71; //links oben
        }
        if(richtung == "oben"){
            gruppe.rotation.y = 3.14; //rechts unten
        }
        if(richtung == "rechts"){
            gruppe.rotation.y = 1.57; //rechts oben
        }

        return gruppe;

    }
    function createI(richtung){
        var gruppeI = createEckpunkte();
        gruppeI.remove(gruppeI.children[1]); // Entfernt die erste Box
        var cube = createCube();
        cube.position.set(1, 1, 0); // Setzt die Position des Würfels
      
        gruppeI.add(cube);
        if (richtung == 'links' || richtung =='rechts'){
            gruppeI.rotation.y = 1.57; //links oben

        }
        if (richtung == 'oben' || richtung =='unten'){

        }         

              
        return gruppeI;

    }

    function createN(charakter){
        var gruppeN = createEckpunkte();    
        gruppeN.remove(gruppeN.children[3]); // Entfernt die erste Box

        if(charakter == "links"){
            gruppeN.rotation.y = 4.71; //links oben
        }
        if(charakter == "oben"){
            gruppeN.rotation.y = 3.14; //rechts unten
        }
        if(charakter == "unten"){
        }
        if(charakter == "rechts"){
            gruppeN.rotation.y = 1.57; //rechts oben
        }

        return gruppeN;

    }
    function createU(charakter){
        var gruppeU =createEckpunkte();    
        var cube = createCube();
        cube.position.set(1, 1, 0); // Setzt die Position des Würfels
        gruppeU.add(cube); 

        if(charakter == "links"){
        }
        if(charakter == "oben"){
            gruppeU.rotation.y = 4.71; //rechts unten
        }
        if(charakter == "unten"){
            gruppeU.rotation.y = 1.57; //rechts oben
        }
        if(charakter == "rechts"){
            gruppeU.rotation.y = 3.14; //rechts oben
        }

        return gruppeU;

    }
    function createXFree(){
        var gruppeX = createEckpunkte();    
        gruppeX.remove(gruppeX.children[2]); // Entfernt die zweite Box
        gruppeX.remove(gruppeX.children[1]); // Entfernt die dritte Box
        return gruppeX;

    }
    
  
   function zufallsRichtung() {
    return richtungen[Math.floor(Math.random() * richtungen.length)];
}

function zufallsTeil(richtung) {
    const teil = teile[Math.floor(Math.random() * teile.length)];
    return teil(richtung);      
}                     
    const richtungen = ["links", "oben", "unten", "rechts"];
    const teile = [createT, createU, createN, createI];    
    const labyrinth = [       
    [createEckpunkte() ,zufallsTeil("links"),zufallsTeil("links"),zufallsTeil("links"),zufallsTeil("links"),zufallsTeil("links"),createEckpunkte('linksOben')],
    [zufallsTeil("unten"),createXFree(),zufallsTeil(zufallsRichtung()),createXFree(),zufallsTeil(zufallsRichtung()), createXFree(), zufallsTeil('oben')],
    [zufallsTeil("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), zufallsTeil('oben')],
    [zufallsTeil("unten"),createXFree(),zufallsTeil(zufallsRichtung()),createXFree(),zufallsTeil(zufallsRichtung()), createXFree(), zufallsTeil('oben')],
    [zufallsTeil("unten"),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()),zufallsTeil(zufallsRichtung()), zufallsTeil(zufallsRichtung()), zufallsTeil('oben')],
    [zufallsTeil("unten"),createXFree(),zufallsTeil(zufallsRichtung()),createXFree(),zufallsTeil(zufallsRichtung()), createXFree(), zufallsTeil('oben')],
    [createEckpunkte('rechtsUnten') ,zufallsTeil("rechts"),zufallsTeil("rechts"),zufallsTeil("rechts"),zufallsTeil("rechts"),zufallsTeil("rechts"),createEckpunkte('rechtsOben')],
];

    function moveMaze(spalte,richtung){
        var newPart;

        if(richtung =='l'){
            newPart= zufallsTeil("unten");
            newPart.position.set(labyrinth[spalte][0].position.x -3, labyrinth[spalte][0].position.y, labyrinth[spalte][0].position.z)
            scene.add(newPart);
            for(let k = 0; k< labyrinth[spalte].length;k++){
            labyrinth[spalte][k].position.x += 3;
            }            
            newPart.position.x +=3;              
            labyrinth[spalte].unshift(newPart);
            const removed = labyrinth[spalte].pop();    
            scene.remove(removed);                   
       
        }

        else if (richtung == 'o'){
    
            newPart= zufallsTeil("links");
            newPart.position.set(labyrinth[0][spalte].position.x , labyrinth[0][spalte].position.y, labyrinth[0][spalte].position.z-3)
            scene.add(newPart);

            for(let k = 0; k< labyrinth[spalte].length;k++){
                        labyrinth[k][spalte].position.z += 3;
                    }
            newPart.position.z +=3;
            scene.remove(labyrinth[labyrinth[0].length-1][spalte]);
        
            var removed = labyrinth[0].splice(spalte,1,newPart)[0];

            for(let k = 1; k< labyrinth[0].length;k++){
                removed = labyrinth[k].splice(spalte,1,removed)[0];


               }
            
             

        }
        else {
            return false;
        }

        
    }
   
    //Create Maze

    for(let o = 0; o< labyrinth[0].length; o++){
         const reihe = new THREE.Group();        for (let i = 0; i < labyrinth[0].length; i++) {
            labyrinth[o][i].position.set(i * 3 , 0, o*3);
            scene.add(labyrinth[o][i]);
            
        }


    }     
        



    
    
    var chan = createI();
    chan.position.set(-4,0,6);
    chan.rotation.y = 1.57
    scene.add(chan);


    var ch = createI();
    ch.position.set(-4,0,12);
    scene.add(ch);

    var c = createI();
    c.position.set(12,0,-4);
    scene.add(c);
                            
    var change = createI();
    change.position.set(6,0,-4);
    
    scene.add(change);
                 
    moveMaze(2,'o');

    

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
    const ambientIntensity = 1.0;
    const ambientLight = new THREE.AmbientLight(ambientColor, ambientIntensity);
    ambientLight.castShadow = true;
    scene.add(ambientLight);

    
    

    
    var trackballControls = initTrackballControls(camera, gl);
    var clock = new THREE.Clock();

    var control = new function () {
            this.rotY1 = 0;
            this.rotZ1 = 0;
            this.rotZ2 = 0;
            this.rotZ3 = 0;
        };

    var gui = new dat.GUI();
    
   
    gui.add(control, 'rotY1', -2, 2 * Math.PI);
    gui.add(control, 'rotZ1', -2, 2 * Math.PI);
    gui.add(control, 'rotZ2', -2, 2 * Math.PI);
    gui.add(control, 'rotZ3', -2, 2 * Math.PI);

    
   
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
        for (let p=1;p<labyrinth[1].length-1;p++){
            for(let k = 1; k<labyrinth[p].length-1;k++){
                labyrinth[p][k].rotation.y = control.rotY1;
            }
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