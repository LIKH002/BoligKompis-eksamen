import React from "react";
import { useNavigate } from "react-router-dom";
import { TopNav } from "../components/TopNav";
import { BuildingViewer } from "../components/building/BuildingViewer";
import { KIRKEVEIEN_STATUSES } from "../data/kirkeveienPark";

export const BuildingKirkeveienPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#F5F5F5] text-[#1A1A1A]">
      <TopNav />

      <BuildingViewer
        projectName="Kirkeveien Park"
        onClose={() => navigate("/boligprosjekter")}
        getApartmentPath={(id) =>
          `/prosjekt/kirkeveien-park/${id.toLowerCase()}`
        }
        statuses={KIRKEVEIEN_STATUSES}
      />
    </div>
  );
};
