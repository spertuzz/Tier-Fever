// Physics engine object
var phys = new SimplePhysJS({
	timescale: 2,
	substeps: 1,
	g: new Vector2()
})

document.addEventListener('DOMContentLoaded', function () {
	// Rendering stuff
	const canvas = document.getElementById('bgCanvas')

	// Renderer
	var renderer = new PhysRenderer({
		phys: phys,
		canvas: canvas,
		drawTriangles: false,
		drawRadii: false,
		fillShapes: false,
		lineColor: '#cccccc',
		fillColor: '#cccccc'
	})

	// Update canvas size dynamically
	function resizeCanvas() {
	  canvas.width = window.innerWidth
	  canvas.height = window.innerHeight
	}
	window.addEventListener('resize', resizeCanvas)
	resizeCanvas()

	document.addEventListener('click', function(event) {
		// Ignore useless clicks
		if (event.target.closest('.card, button, main, div, input, select')) { return; }
		
		// Get physics coordinates
		const worldX = (event.clientX - canvas.width / 2) / renderer.scale
		const worldY = (event.clientY - canvas.height) / -renderer.scale
		
		phys.addRadialImpulse(
			new Vector2(worldX, worldY),
			15,
			100
		)
	})

	for (let i = 0; i < canvas.width * canvas.height / 5000; i++) {
		let pos = new Vector2(
			(Math.random() * canvas.width - canvas.width / 2) / renderer.scale,
			(Math.random() * canvas.height) / renderer.scale
		)
		let size = Math.max(Math.random() * 4, 2)
		let vel = new Vector2((Math.random() - 0.5) / size, (Math.random() - 0.5) / size * 2)
		let angVel = (Math.random() - 0.5) / size / 5
		let rand = Math.random()
		if (rand < 0.3) {
			new Rigidbody({
				mass: size ** 2,
				pos: pos,
				shape: {
					type: 'Ball',
					radius: size
				},
				vel: vel,
				angVel: angVel,
				parent: phys
			})
		}
		else if (rand < 0.6) {
			new Rigidbody({
				mass: size ** 2,
				pos: pos,
				shape: {
					type: 'Polygon',
					vertices: [
						new Vector2(size, size),
						new Vector2(size, -size),
						new Vector2(-size, -size),
						new Vector2(-size, size)
					]
				},
				theta: Math.random() * 2 * Math.PI,
				vel: vel,
				angVel: angVel,
				parent: phys
			})
		}
		else {
			new Rigidbody({
				mass: size ** 2,
				pos: pos,
				shape: {
					type: 'Polygon',
					vertices: [
						new Vector2(0, 0),
						new Vector2(size / 2, size * Math.pow(3, 0.5) / 2),
						new Vector2(size, 0)
					]
				},
				theta: Math.random() * 2 * Math.PI,
				vel: vel,
				angVel: angVel,
				parent: phys
			})
		}
	}
})
