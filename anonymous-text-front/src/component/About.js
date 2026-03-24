'use client'
const About = () => {
    return (
        <div className="grid justify-center items-start bg-gray-100 p-4">
            <div className="max-w-4xl w-full h-full grid grid-cols-1 md:grid-cols-2">
                <div className="flex items-center justify-center p-2">
                    <img
                        src="./about-image.jpg" // Replace with your image source
                        alt="About Us"
                        className="rounded-lg object-cover w-full h-auto max-w-xs" // Adjust size as needed
                    />
                </div>
                <div className="flex flex-col justify-center p-2">
                    <h1 className="text-3xl font-bold mb-4">About Us</h1>
                    <p className="text-gray-700 mb-4">
                        At <strong>Whisper Mailbox</strong>, we believe in the power of communication. Our mission is to provide a secure and anonymous platform for individuals to share their thoughts, feelings, and messages without fear of judgment.
                    </p>
                    <p className="text-gray-600 mb-4">
                        Founded by a team of passionate tech enthusiasts, we strive to create a welcoming environment that fosters understanding, support, and empathy. Whether it’s sharing a secret, seeking advice, or just reaching out to someone anonymously, our platform empowers you to communicate freely.
                    </p>
                    <p className="text-gray-600">
                        Join us today and experience the freedom of anonymous communication!
                    </p>
                </div>
            </div>

            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2">
                <div className="flex flex-col justify-center p-2">
                    <h1 className="text-3xl font-bold mb-4">Our Vision</h1>
                    <p className="text-gray-700 mb-4">
                        We envision a world where everyone has the freedom to share their voice without constraints. We strive to create a welcoming environment that fosters understanding, support, and empathy.
                    </p>
                </div>
                <div className="flex items-center justify-center p-2">
                    <img
                        src="./about-image.jpg" // Replace with your image source
                        alt="Our Vision"
                        className="rounded-lg object-cover w-full h-auto max-w-xs" // Adjust size as needed
                    />
                </div>
            </div>

            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2">
                <div className="flex items-center justify-center p-2">
                    <img
                        src="./about-image.jpg" // Replace with your image source
                        alt="Our Values"
                        className="rounded-lg object-cover w-full h-auto max-w-xs" // Adjust size as needed
                    />
                </div>
                <div className="flex flex-col justify-center p-2">
                    <h1 className="text-3xl font-bold mb-4">Our Values</h1>
                    <p className="text-gray-700 mb-4">
                        We prioritize your confidentiality and security, ensuring that your messages remain private and protected.
                    </p>
                    <p className="text-gray-600 mb-4">
                        We encourage users to express themselves, embrace vulnerability, and connect with others on a deeper level.
                    </p>
                    <p className="text-gray-600">
                        Join us today and experience the freedom of anonymous communication!
                    </p>
                </div>
            </div>
        </div>
    )
}

export default About;
