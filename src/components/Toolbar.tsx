import { Component } from 'react';
import Button from './Button';

type ToolbarProps = {
  filters: string[];
  selected: string;
  onSelectFilter: (evt: React.MouseEvent<HTMLDivElement>, item: string) => void;
};

class Toolbar extends Component<ToolbarProps> {
  render() {
    const { filters, selected, onSelectFilter } = this.props;

    return (
      <div className="toolbar">
        {filters.map((item) => (
          <Button
            key={item}
            item={item}
            selected={selected}
            onSelectFilter={onSelectFilter}
          />
        ))}
      </div>
    );
  }
}

export default Toolbar;
