export default function LoginPage() {
	return (
		<div className='min-h-screen flex items-center justify-center bg-slate-950 px-4'>
			<div className='w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-lg border border-slate-800'>
				<h1 className='text-3xl font-bold text-white text-center'>Login</h1>

				<p className='text-slate-400 text-center mt-2'>
					Welcome back to NextGen LMS
				</p>

				<form className='mt-8 space-y-5'>
					<input
						type='email'
						placeholder='Email Address'
						className='w-full p-3 rounded-lg bg-slate-800 text-white outline-none'
					/>

					<input
						type='password'
						placeholder='Password'
						className='w-full p-3 rounded-lg bg-slate-800 text-white outline-none'
					/>

					<button
						type='submit'
						className='w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg'>
						Login
					</button>
				</form>
			</div>
		</div>
	);
}
