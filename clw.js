const equipmentList =['Laptop','projector','Router','Board','inverter']

equipmentList.push('Screwdriver')
equipmentList.unshift('Magnet')

const removedItem = equipmentList.shift()

const totalItems = equipmentList.length >= 7 ? 'The lab is fully equipped': 'The lab needs more equipment'

console.log(totalItems)
console.log('Removed item: ' , removedItem)
console.log('Current equipment list: ' + equipmentList.slice(0,-1), 'and ' + equipmentList.slice(-1) )