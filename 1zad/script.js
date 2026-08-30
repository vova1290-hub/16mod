function hello() {
  console.log('Skill');
}
try { 
  hello();
} catch(error) {
    console.error('ошибка', error);
}
 
console.log('complete');