import Imagem from '../assets/imagem.jpg'

const Home = () => {
  return (
    <section className='bg-gray-800 text-white min-h-screen flex flex-col'>
      <div className='flex-1 items-center'>
        <p className='text-4x1'>Desenvolvedor</p>
      <h4 className='text-lg text-yellow-300'>Melhor estilização</h4>
      </div>
      <div className='flex-1 items-center justify-center relative'>
        <img src={Imagem} className='w-full max-w-sm md:max-w-md lg:max-w-lg z-10 rounded-lg'></img>
      </div>
    </section>
  )
}

export default Home
