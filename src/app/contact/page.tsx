import React from 'react'
import Header from '../header/page'

export default function Contact() {
  return (
    <>
      <section className="w-full h-full flex items-center justify-between gap-20 flex-col">
        <Header />
        <div className="h-130 w-200 p-4 
        backdrop-blur-md flex flex-col 
        justify-between items-center
         border-b-2 border-l-2 border-black">
          <p
            className="flex w-full h-1/3 itens-center
              text-2xl justify-center items-center
              font-bold text-gray-800 p-1.5 rounded-br-2xl rounded-tl-2xl
             font-stretch-50% bg-gradient-to-r from-green-100 to-blue-400">
            Entre em contato comigo para discutir ideias, projetos ou qualquer outra coisa que você tenha em mente. Estou sempre aberto a novas oportunidades e colaborações.
          </p>
          <div className="flex flex-col w-full h-1/2 
          items-center space-y-4 justify-center 
          rounded-br-2xl rounded-tl-2xl
        bg-gradient-to-r from-green-100 to-blue-400
            border-black-300 p-4 ">
            <div className="flex w-1/2 border-b-2 border-l-2 items-center p-1.5 space-x-2">
              <span className="font-bold">Email:</span>
              <a
                target='_blank'
                href="https://outlook.live.com/mail/0/"
                className="text-gray-800 hover:underline hover:text-black">
                lukinhas.kell@hotmail.com
              </a>
            </div>
            <div className="flex w-1/2 border-b-2 border-l-2 items-center p-1.5 space-x-2">
              <span className="font-bold">Telefone:</span>
              <a target='_blank'
                href="tel:+88992414480"
                className="text-gray-800 hover:underline hover:text-black">
                +55 88992414480
              </a>
            </div>
            <div className="flex w-1/2 border-b-2 border-l-2 items-center p-1.5 space-x-2">
              <span className="font-bold">LinkedIn:</span>
              <a target='_blank'
                href="https://www.linkedin.com/in/lucasss7195/"
                className="text-gray-800 hover:underline hover:text-black">
                linkedin.com/in/lucasss7195
              </a>
            </div>
            <div className="flex w-1/2 border-b-2 border-l-2 items-center p-1.5 space-x-2">
              <span className="font-bold">Github:</span>
              <a
                target='_blank'
                href="https://github.com/LucaSaSi?tab=repositories"
                className="text-gray-800 hover:underline hover:text-black">
                https://github.com/LucasSSLV
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
