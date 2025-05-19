import Image from 'next/image'
import React from 'react'

export default function About() {
  return (
    <>
      {/* <section className="flex items-center justify-center min-h-screen"> */}
      <div className="h-130 w-200 p-4 backdrop-blur-md flex flex-col 
         border-b-2 border-l-2 border-black
          justify-between items-center">
        <div className="hover:scale-110 duration-200
           rounded-full overflow-hidden h-50 w-50 
           border-r-2 border-t-2 border-black">
          <Image
            src='/images/myPhoto.jpg'
            alt='minha imagem'
            width={200} height={200}
            className="object-cover w-full h-full" />
        </div>
        <div className="flex border-r-2 border-t-2
         border-black items-center 
          w-full h-1/2 text-2xl text-left font-stretch-30%
          font-bold text-gray-800 p-1.5 rounded-br-2xl rounded-tl-2xl
          bg-gradient-to-r from-green-100 to-blue-400
         ">
          <p>
            Olá meu nome é lucas, estou iniciando minha jornada como desenvolvedor web.
            Estou sempre em busca de aprender e aprimorar minhas habilidades.
            Atualmente, estou cursando Engenharia de Software, já vi um pouco de backend e front com tecnologias
            como React, Next.js, Node.js, Express.js e MongoDB Atlas. Estou ansioso para me envolver
            em projetos reais que irão me levar adiante.
          </p>
        </div>
      </div>
      {/* </section> */}
    </>

  )
}
