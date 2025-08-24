import React from "react";
import Card from "../../../components/Card";

const GlobalModal = ({ children, closeModal }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black opacity-50" />
      <Card className="relative z-10 p-4 sm:p-6 ">
        
        {children}
        
      </Card>
    </div>
  );
};

export default GlobalModal;
