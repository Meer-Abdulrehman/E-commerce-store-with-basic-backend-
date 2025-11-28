const AboutUs = () => {
  return (
    <div className="max-w-6xl mx-auto py-16 px-4">
      {/* Hero Image */}
      <div className="w-full mb-12">
        <div className="relative rounded-lg shadow-lg overflow-hidden">
          <picture>
            <source
              type="image/webp"
              srcSet={
                "data:image/jpeg;base64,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"
              }
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
            <source
              type="image/jpeg"
              srcSet={
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG2eoYZoqDOGebeJ3czYqzr4NBjBecAarKRQ&s"
              }
              sizes="(max-width: 1024px) 100vw, 1200px"
            />

            <img
              src="https://images.unsplash.com/photo-1508873699372-7ae2f2ab0f9f?auto=format&fit=crop&w=1200&q=80"
              alt="Our team working together"
              className="w-full h-96 object-cover"
              loading="lazy"
            />
          </picture>

          {/* gradient overlay for a generated / stylized look */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,18,18,0.0) 30%, rgba(8,10,25,0.28) 100%)",
            }}
          />

          {/* caption to give a design-forward / generated aesthetic */}
          <div className="absolute left-6 bottom-6 text-white">
            <h2 className="text-2xl font-semibold drop-shadow-lg">
              Handcrafted &amp; Crafted by Design
            </h2>
            <p className="text-sm opacity-90">
              A creative, modern team — inspired by generative design
            </p>
          </div>
        </div>
      </div>

      {/* About Description */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <p className="text-gray-700 text-lg mb-4">
          At [Your Company Name], we believe in creating products that make life
          simpler, better, and more enjoyable. Founded with a passion for
          innovation and quality, our mission is to bring unique solutions to
          our customers while maintaining the highest standards of service.
        </p>
        <p className="text-gray-700 text-lg mb-4">
          Over the years, we have grown into a trusted brand, driven by
          creativity, dedication, and a commitment to excellence. Every product
          we offer is crafted with care, designed to meet real needs, and backed
          by our promise of quality and reliability.
        </p>
        <p className="text-gray-700 text-lg">
          Our team is passionate about building lasting relationships with our
          clients, understanding their needs, and exceeding their expectations.
          Together, we aim to inspire, innovate, and make a positive impact in
          every community we serve.
        </p>
      </div>
    </div>
  );
};

export default AboutUs;
