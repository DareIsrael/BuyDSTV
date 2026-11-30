export const AboutBusiness: React.FC = () => {
  return (
    <section className="relative bg-dark py-16 sm:py-20 border-t border-gray-800/80">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-dark-card/90 backdrop-blur-xl rounded-2xl p-6 sm:p-10 border border-gray-800/80 shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About Our Business
            </span>
          </h2>

          <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
            <p>
              We are a growing retail business focused on providing quality electronics, household appliances, security equipment and digital entertainment products to customers.
            </p>
            <p>
              Our product range includes consumer electronics, electronic gadgets, home appliances and related accessories. We are also expanding our catalogue to include CCTV cameras and security systems, free-to-air decoders, decoder accessories and other electronic products.
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">
              Our Product Categories
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 p-3.5 rounded-xl bg-dark/60 border border-gray-800">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  <strong className="text-white">Electronics and Gadgets:</strong> Everyday electronic devices and accessories.
                </span>
              </li>
              <li className="flex items-start gap-3 p-3.5 rounded-xl bg-dark/60 border border-gray-800">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  <strong className="text-white">Home Appliances:</strong> Useful electronic appliances for the home.
                </span>
              </li>
              <li className="flex items-start gap-3 p-3.5 rounded-xl bg-dark/60 border border-gray-800">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  <strong className="text-white">CCTV and Security Equipment:</strong> Security cameras and related monitoring equipment.
                </span>
              </li>
              <li className="flex items-start gap-3 p-3.5 rounded-xl bg-dark/60 border border-gray-800">
                <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">
                  <strong className="text-white">Digital Entertainment:</strong> Free-to-air decoders and compatible accessories.
                </span>
              </li>
            </ul>
          </div>

          <div className="mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">
              Expanding Our Catalogue
            </h3>
            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              <p>
                As a growing business, we are continuously working to expand our product selection. Some of the product categories listed above are currently being added to our catalogue and will become available as listings and stock are confirmed.
              </p>
              <p>
                Our goal is to make it convenient for customers to discover and purchase electronic products and household essentials through our website.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-800/80">
            <p className="text-white font-semibold text-sm sm:text-base">
              Thank you for choosing us. We look forward to serving you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

