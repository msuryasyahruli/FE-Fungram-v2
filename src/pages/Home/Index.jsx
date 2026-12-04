import React from "react";
import Content from "./Content";
import Stories from "./Stories";
import Suggested from "./Suggested";
import Header from "./Header";

const Index = () => {
  return (
    <div className="flex w-full justify-center px-6 md:px-0">
      <section className="flex w-full max-w-[500px] flex-col items-center">
        <Header />
        <Stories />
        <Content />
      </section>
      <section className="ms-10 w-80 flex-shrink-0 lg:hidden">
        <Suggested />
      </section>
    </div>
  );
};

export default Index;
