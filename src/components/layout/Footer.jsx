export default function Footer() {
	return (
		<footer className="mt-8 border-t">
			<div className="mx-auto max-w-7xl px-4 py-8 grid gap-6 md:grid-cols-3 text-sm">
				<div>
					<div className="font-semibold mb-2">Leave Manager</div>
					<p className="text-slate-600">Simple, fast, and delightful leave tracking for teams.</p>
				</div>
				<div>
					<div className="font-semibold mb-2">Resources</div>
					<ul className="space-y-1 text-slate-600">
						<li><a className="hover:text-sky-700" href="#">Docs</a></li>
						<li><a className="hover:text-sky-700" href="#">Support</a></li>
						<li><a className="hover:text-sky-700" href="#">Privacy</a></li>
					</ul>
				</div>
				<div>
					<div className="font-semibold mb-2">Company</div>
					<ul className="space-y-1 text-slate-600">
						<li><a className="hover:text-sky-700" href="#">About</a></li>
						<li><a className="hover:text-sky-700" href="#">Careers</a></li>
						<li><a className="hover:text-sky-700" href="#">Contact</a></li>
					</ul>
				</div>
			</div>
			<div className="text-center text-xs text-slate-500 pb-8">
				© {new Date().getFullYear()} Leave Manager. All rights reserved.
			</div>
		</footer>
	)
}


