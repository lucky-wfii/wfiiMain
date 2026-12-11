const WfiiFilm = () => {
	return (
		<section
			aria-labelledby="wfii-film-title"
			className="relative overflow-hidden bg-gradient-to-br from-[#FCFCFA] via-[#F8F5EE] to-[#FCFCFA] py-16 sm:py-20 lg:py-24"
		>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#FF6347]/10 blur-[100px]"
			/>

			<div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
					<span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF4500]/20 bg-white/75 px-4 py-2 text-sm font-semibold text-[#FF4500] shadow-sm backdrop-blur-sm">
						<span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#FF4500] to-[#FF6347]" />
						Venture By The Bay · Goa 2027
					</span>
					<h2
						id="wfii-film-title"
						className="font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl"
					>
						Venture By The Bay,{" "}
						<span className="bg-gradient-to-r from-[#FF4500] via-[#FF6347] to-[#DC143C] bg-clip-text text-transparent">
							Goa 2027
						</span>
					</h2>
					<p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
						A three-day gathering by the bay, bringing ambitious
						founders together for meaningful conversations,
						connections, and new opportunities.
					</p>
				</div>

				<div className="mx-auto max-w-5xl rounded-[1.75rem] bg-gradient-to-br from-[#FF4500]/30 via-[#FF6347]/15 to-transparent p-px shadow-[0_24px_80px_-32px_rgba(255,69,0,0.35)]">
					<div className="overflow-hidden rounded-[calc(1.75rem-1px)] bg-[#171717] p-1.5 sm:p-2">
						<video
							className="aspect-video w-full rounded-2xl bg-black object-contain"
							autoPlay
							controls
							controlsList="nodownload noplaybackrate"
							disablePictureInPicture
							muted
							playsInline
							preload="metadata"
							aria-label="WFII event video"
						>
							<source
								src="https://res.cloudinary.com/teypzknq/video/upload/v1796974302/WhatsApp_Video_2026-12-11_at_12.48.31_PM_1.mp4"
								type="video/mp4"
							/>
							Your browser does not support HTML video.
						</video>
					</div>
				</div>
			</div>
		</section>
	);
};

export default WfiiFilm;
