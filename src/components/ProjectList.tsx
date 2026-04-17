import { Component } from 'react';
import type { Project } from './Portfolio';

type ProjectListProps = {
  projects: Project[];
};

class ProjectList extends Component<ProjectListProps> {
  render() {
    const { projects } = this.props;

    return (
      <div className="projects">
        {projects.map((item) => (
          <img key={item.id} src={item.img} alt={item.category} />
        ))}
      </div>
    );
  }
}

export default ProjectList;
