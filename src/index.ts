// console.log('start')

// ;(async function () {
// 	console.log(1)
//     await console.log(2)
//     console.log(3)
// })()

// console.log('end')

// ====================================
// console.log('start')

// setTimeout(() => {
// 	console.log(1)
// })

// new Promise((res) => {
// 	res(2)
// }).then(console.log)

// setTimeout(() => {
// 	console.log(3)
// })

// new Promise((res) => {
// 	res(4)
// }).then(console.log)

// console.log('end')

// ====================================

// console.log(typeof null)
// console.log([] === [])
// console.log({} === {})
// console.log((() => {}) === (() => {}))

// ====================================

const item = [
	{
		node: 1,
		child: [
			{
				node: 2,
				child: [
					{
						node: 4,
						child: [],
					},
					{
						node: 5,
						child: [],
					},
				],
			},
			{
				node: 3,
				child: [
					{
						node: 6,
						child: [],
					},
					{
						node: 7,
						child: [],
					},
				],
			},
		],
	},
]

// function abc(arr: any) {
// 	arr.forEach((element) => {
// 		console.log(element.node)
// 		abc(element.child)
// 	})
// }
// abc(item)

// function efg(arr: Pyramid) {
// 	arr.forEach((element) => {
// 		console.log(element.node)
// 		setTimeout(() => {
// 			efg(element.child)
// 		})
// 	})
// }

// efg(item)

// type Pyramid ={node:number,child:Pyramid}[]
