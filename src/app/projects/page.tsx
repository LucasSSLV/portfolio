import React from 'react'
import Header from '../header/page';

const projects = [
    {
        title: 'Clima agora',
        description: 'Quer saber se vai chover?',
        link: 'https://clima-agora-lss.netlify.app/'
    },
    {
        title: 'Engenho Nogueira',
        description: 'Cachaça, tradicão e sabor',
        link: 'https://engenhonogueira.vercel.app/'
    },
    {
        title: 'Shermamn',
        description: 'Salão de beleza feminino',
        link: 'https://shermann.vercel.app/'
    }, {
        title: 'Seu perfil no github',
        description: 'Busque seu perfil no github',
        link: 'https://seugitnohub.netlify.app/'
    }
];

export default function Projects() {
    return (
        <>
            <div className='w-full h-full flex-col flex items-center justify-center gap-20'>
                <Header />
                <section className="flex h-130 flex-col 
                w-200 container p-4 items-center
                justify-center bg-opacity-50
                backdrop-blur-md border-r-2 border-t-2
                    border-black-300">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <div key={index} className="hover:bg-sky-50 hover:scale-110
                             duration-200 p-4 rounded-lg bg-opacity-50
                             bg-gradient-to-r from-green-100 to-blue-400
                             shadow-lg border-b-2 border-l-2 border-black">
                                <h2 className="text-2xl font-bold mb-2">{project.title}</h2>
                                <p className="text-gray-700 mb-4">{project.description}</p>
                                <a target='_blank' href={project.link}
                                    className="text-blue-700 hover:underline">
                                    Ver mais
                                </a>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}
