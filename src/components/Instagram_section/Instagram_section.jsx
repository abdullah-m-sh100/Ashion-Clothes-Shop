import "./Instagram_section.css";
import { inst_images } from "../../assets/info";
import InstagramSectionCard from "../Instagram_section_card/Instagram_section_card";
import SectionHead from "../SectionHead/SectionHead";

const InstagramSection = () => {
  return (
    <section className="InstagramSection">
      <SectionHead eyebrow="Follow us on Instagram" title="@ashion_shop" />
      <div className="all_card">
        {inst_images.map((inst) => (
          <InstagramSectionCard key={inst.id} image={inst.image} />
        ))}
      </div>
    </section>
  );
};

export default InstagramSection;
