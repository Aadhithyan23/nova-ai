import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">

      <div className="max-w-7xl mx-auto">

        {/* ---------------------- Top Footer ----------------------- */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">

          {/*----------- Brand ------------- */}
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-4">Nova AI</h2>
            <p className="text-gray-400 leading-7">
              Nova AI helps businesses automate workflows,
              unlock insights, and scale faster using
              modern AI-powered solutions.
            </p>
          </div>

          {/*----------------------- Links --------------------------- */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">

            {/* ------------------------ Product -------------------------- */}
            <div>

              <h3 className="text-lg font-semibold mb-4">Product</h3>

              <ul className="space-y-3 text-gray-400">

                <li className="hover:text-white transition cursor-pointer">Features</li>
                <li className="hover:text-white transition cursor-pointer">Pricing</li>
                <li className="hover:text-white transition cursor-pointer">Integrations</li>

              </ul>

            </div>

            {/* ------------------- Company --------------------- */}
            <div>

              <h3 className="text-lg font-semibold mb-4">Company</h3>

              <ul className="space-y-3 text-gray-400">

                <li className="hover:text-white transition cursor-pointer">About</li>
                <li className="hover:text-white transition cursor-pointer">Careers</li>
                <li className="hover:text-white transition cursor-pointer">Contact</li>

              </ul>

            </div>

            {/* ------------- Resources ------------------------- */}
            <div>

              <h3 className="text-lg font-semibold mb-4">Resources</h3>

              <ul className="space-y-3 text-gray-400">

                <li className="hover:text-white transition cursor-pointer">Blog</li>
                <li className="hover:text-white transition cursor-pointer">Documentation</li>
                <li className="hover:text-white transition cursor-pointer">Support</li>

              </ul>

            </div>

          </div>

        </div>

        {/*  -------- Bottom Footer -------------- */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-gray-500 text-sm text-center sm:text-left">© {currentYear} Nova AI. All rights reserved.</p>

          <div className="flex items-center gap-6 text-gray-400 text-sm">

            <p className="hover:text-white transition cursor-pointer">Privacy Policy</p>
            <p className="hover:text-white transition cursor-pointer">Terms of Service</p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;