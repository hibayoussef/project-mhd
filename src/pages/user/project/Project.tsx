import ContactCTA from "../../../components/common/ContactCTA/ContactCTA";
import FilteredProject from "../../../components/user/project/FilteredProject/FilteredProject";
import HeroProject from "../../../components/user/project/Hero/Hero";
import ProjectGallery from "../../../components/user/project/ProjectGallery/ProjectGallery";

function Project() {
  return (
    <div>
      <HeroProject />
      <FilteredProject />
      <ProjectGallery />
      <ContactCTA />
    </div>
  );
}

export default Project;
