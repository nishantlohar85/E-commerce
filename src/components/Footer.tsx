

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8">
            <div className="max-w-7xl mx-auto px-4">

                {/* <!-- Logo / Store Name --> */}
                <h2 className="text-xl font-semibold mb-4">Bigbuy</h2>

                {/* <!-- Links --> */}
                <div className="flex flex-wrap gap-6 text-sm mb-6">
                    <a href="#" className="hover:text-white transition">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition">Terms & Conditions</a>
                    <a href="#" className="hover:text-white transition">Refund Policy</a>
                    <a href="#" className="hover:text-white transition">Contact Us</a>
                    <a href="#" className="hover:text-white transition">FAQs</a>
                </div>

                {/* <!-- Divider --> */}
                <div className="h-px bg-gray-700 mb-4"></div>

                {/* <!-- Bottom Text --> */}
                <p className="text-sm text-gray-400">
                    © 2025 Bigbuy. All rights reserved.
                </p>
            </div>
        </footer>

    )
}

export default Footer