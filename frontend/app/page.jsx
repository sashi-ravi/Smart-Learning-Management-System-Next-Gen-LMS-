import Link from 'next/link';

export default function Home() {
	return (
		<div className='min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-4'>
			{/* Title */}
			<h1 className='text-5xl font-bold text-center'>NextGen LMS</h1>

			{/* Subtitle */}
			<p className='text-slate-400 mt-4 text-center max-w-xl'>
				AI-Based Smart Learning Management System with personalized learning
				paths, student engagement tracking, and an intelligent tutor chatbot.
			</p>

			{/* Banner Box */}
			<div className='mt-10 bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-lg text-center max-w-2xl'>
				<h2 className='text-2xl font-semibold'>
					Transform Your Learning Experience 🚀
				</h2>

				<p className='text-slate-400 mt-3'>
					Join our platform to explore smart learning, track your progress, and
					get AI-powered recommendations tailored just for you.
				</p>
			</div>

			{/* Buttons */}
			<div className='mt-10 flex gap-6'>
				<Link href='/login'>
					<button className='bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold'>
						Login
					</button>
				</Link>

				<Link href='/register'>
					<button className='border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-6 py-3 rounded-lg font-semibold'>
						Register
					</button>
				</Link>
			</div>
		</div>
	);
}
