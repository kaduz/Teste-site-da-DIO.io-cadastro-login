import {useState, useEffect,useCallback, useMemo} from 'react'
const Teste = () => {

    const [name, setName] = useState ('Canguru');
    const [age, setAge] = useState ('22');

  //useMemo = referencia em variaveis (const, var, let)
  //useCallback = referencia de função

   const handleChangeName = useCallback(() => {
    console.log('alterou nome')
        setName (prev => prev === 'Canguru' ? 'Macaco' : 'Canguru')
   }, [])

   const handleChangeAge = useCallback(() => {
    const newAge = 10 * age; 
    console.log('age atual', age, newAge)
        setAge (prev => prev === '22' ? '31' : '22')
   }, []) 

  /*const calculo = useMemo (() => {
      console.log('Calculou', age)
        return 10 * age;
    }, [age]);

      console.log('Renderizou', calculo);*/


   /*const changeUser = () => {
    handleChangeName();
   }

   useEffect(() =>{
   changeUser();
   },[]);*/

   
  return (
    <div>
        <p>
           Idade {age}
        </p>
        <br/>
        <p>
           Nome {name}
        </p>

        <br/>
      <button onClick={handleChangeName}>Alterar Nome</button>
      <br/> <br/>
      <button onClick={handleChangeAge}>Alterar Idade</button>
    </div>
  )
}
export {Teste}
