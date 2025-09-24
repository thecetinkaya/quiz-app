import React from "react";
import AnimatedStepsGuide from "../components/AnimatedStepsGuide";

const Home = () => {
  return (
    <section className="py-20 bg-white is-home">
      <div className="max-w-7xl mx-auto px-6 container-large">
        <div className="flex items-center justify-center text-center flex-align-center">
          <div className="max-w-3xl is-home w-full">
            <div className="text-purple-600 text-lg font-semibold mb-2 label">
              Introducing <span className="font-bold">Instructional Suite</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4 heading-style-72">
              “I had no idea Quizizz <br /> could do that.”
            </h1>

            <div className="text-xl text-gray-500 mb-6">- Almost everybody</div>

            <div className="h-[2px] w-20 bg-gray-300 mx-auto my-4 divider-line" />

            <p className="text-lg text-gray-700 mb-8">
              Create and deliver bell-to-bell curriculum <br />
              resources that meet the needs of every student.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 buttons-container home-hero-section center-aligned">
              <a
                href="/signup"
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md purple-button homepage"
              >
                <div className="button-subtext text-sm">öğretmenler</div>
                <div className="flex items-center justify-center gap-2 button-bottom-contain">
                  <div className="button-text">Ücretsiz kaydol</div>
                  <img
                    src="https://cdn.prod.website-files.com/60aca2b71ab9a5e4ececf1cf/62fa641a161d3a38c7681d0e_Right%20Arrow%20Button.svg"
                    alt="Sağa ok"
                    className="w-4 h-4 button-arrow"
                  />
                </div>
              </a>

              <a
                href="/learn-more"
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg text-lg font-medium shadow-md grey-button homepage"
              >
                <div className="button-subtext text-sm">Yöneticiler</div>
                <div className="flex items-center justify-center gap-2 button-bottom-contain">
                  <div className="button-text learn-more">
                    Daha fazla bilgi edin
                  </div>
                  <img
                    src="https://cdn.prod.website-files.com/60aca2b71ab9a5e4ececf1cf/62fa6419161d3ac288681cdc_Purple%20Arrow%20Button.svg"
                    alt="Mor Sağ Ok"
                    className="w-4 h-4 button-arrow"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <AnimatedStepsGuide />
    </section>
  );
};

export default Home;
