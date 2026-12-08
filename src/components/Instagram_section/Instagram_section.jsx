import "./Instagram_section.css";
import { inst_images } from "../../assets/info";
import InstagramSectionCard from "../Instagram_section_card/Instagram_section_card";
import Reveal from "../Reveal/Reveal";
import SectionHead from "../SectionHead/SectionHead";

const InstagramSection = () => {
  return (
    <section className="InstagramSection">
      <SectionHead eyebrow="Follow us on Instagram" title="@ashion_shop" />
      <div className="all_card">
        {inst_images.map((inst, i) => (
          <Reveal key={inst.id} from="zoom" delay={i * 80}>
            <InstagramSectionCard image={inst.image} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default InstagramSection;
