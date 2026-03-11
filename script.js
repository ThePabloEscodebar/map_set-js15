const user = {
    name: 'Pavel',
    age: 25, 
    city: 'Moscow',
}
/* перебор с выводом имени и значения свойств */
for (const key in user) {
    console.log('Имя свойства:', key)
    console.log('Значение свойства:', user[key])
}

/* создание масива по ключам (наименованиям свойств) */
const userKeys = Object.keys(user) /* обращение к глобальному объекту и ключам */

console.log('userKeys:', userKeys)

/* создание масива по значения свойства */
const userValues = Object.values(user)

console.log('userValues:', userValues)

/* перебор значений массива с помощью forEach */
userValues.forEach ((value) => {
    console.log('Значение свойства:', value)
})


/* Object.entries - получение объекта в виде разбитых массивов ключ + свойство */

const userEntries = Object.entries(user)

console.log('userEntries:', userEntries)
/* вывод по отдельности вне массива */
userEntries.forEach(([key, value]) => {
    console.log('Имя свойства:', key),
    console.log('Значение свойства:', value)
})


/* Преобразования одного объекта в другой с помощью entries */


const userEntriesFormatted = userEntries.map(([key, value]) => { 
    return [key.toUpperCase(), `~~${value}~~`]
})

console.log('userEntriesFormatted:', userEntriesFormatted)


/* Обратное преобразование объекта  Object.fromEntries */


const userFormatted = Object.fromEntries(userEntriesFormatted)

console.log('userFormatted', userFormatted)


/* Специальная структура данных - new Map() */

const data = new Map() /* создается новая коллекция */

data.set( 1, 'Один как число') /* динамическое добавление элемента в коллекцию с помощью set */
data.set('1', 'Один как строка') /* 1 значение - имя ключа, 2 значение - свойство ключа */

console.log(data.get(1)) /* вывод значения по ключу методом - get */
console.log(data.get('1'))

data.set('name', undefined)

console.log(data.has('name')) /* проверка на наличие элемента по ключу методом - has */

data.delete('name') /* удаление элемента по ключу */

console.log(data.has('name'))

data.clear() /* удаление всех элементов - clear  */

console.log('data', data)

console.log(data.size) /* свойство - size, указывает количество элементов (пар в Map) */


/* Цикл перебора for of */

const data1 = new Map()
    
data.set('name', 'Pavel')
data.set('age', 25) 


for(const key of data.keys()) { /* keys - перебираемый объект с ключами */
    console.log('key', key)
}

for(const value of data.values()) { /* values - перебираемый объект с свойствами */
    console.log('value', value)
}

for(const entries of data.entries()) { /* entries - перебираемый объект с каждой итерацие ключ + значение  */
    console.log('entries', entries)
}

/* forEach - call back порядок сущности */

data.forEach((value, key, map) => {
    console.log('key', key)
    console.log('value', value)
    console.log('map', map)
})


/* Преобразование объекта в коллекцию */

const obj = {
    name: 'Pavel',
    age: 25,
}

const map = new Map(Object.entries(obj))

map.forEach((value, key) =>{
    console.log(`${key}: ${value}`)
})


/* Set - специальная коллекция, которая хранит только значение и может быть только в единственном экземпляре */

const set = new Set ([1, 2, 2, 2, 3])

console.log(set)


const arr = [] 

const set1 = new Set()

arr.push('Pavel') /* push - добавление элемента в массив */

set1.add('PavelSetovich') /* add - добавление элемента в коллекцию */

/* есть те же самые команды что и в map - delete, has, clear, size */

/* для перебора set коллекции используются методы как и у map */

const set2 = new Set()

set2.add('pavel')
set2.add('kirill')

for (const key of set2.keys()){
    console.log('key:', key)
}
for (const value of set2.values()){
    console.log('value:', value)
}
for (const entry of set2.entries()){
    console.log('entry:', entry)
}

console.log('set2 values:')
set2.forEach((value) =>{
    console.log(value)
})