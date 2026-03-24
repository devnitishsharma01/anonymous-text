'use client'
const Contact = () => {
    return (
        <div className="grid justify-center items-start bg-gray-100 p-4">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2">
                <div className="flex flex-col justify-center p-2">
                    <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
                    <p className="text-gray-700 mb-4">
                        We would love to hear from you! Please fill out the form below, and we will get back to you as soon as possible.
                    </p>
                    <p className="text-gray-600 mb-4">
                        Your feedback is important to us, and we are committed to providing a responsive and engaging experience.
                    </p>
                </div>
                <div className="flex items-center justify-center p-2">
                    <img
                        src="./contact-image.jpg" // Replace with your image source
                        alt="Contact Us"
                        className="rounded-lg object-cover w-full h-auto max-w-xs" // Adjust size as needed
                    />
                </div>
            </div>

            <div className="max-w-4xl w-full mt-8">
                <form className="px-8 pt-6 pb-8 mb-4">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Your Name"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Your Email"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="message">
                            Message
                        </label>
                        <textarea
                            id="message"
                            rows="4"
                            placeholder="Your Message"
                            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                        ></textarea>
                    </div>
                    <div className="flex items-center justify-between">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        >
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Contact;
