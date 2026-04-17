import { Component } from 'react';

type ButtonProps = {
  item: string;
  selected: string;
  onSelectFilter: (evt: React.MouseEvent<HTMLDivElement>, item: string) => void;
};

class Button extends Component<ButtonProps> {
  render() {
    const { item, selected, onSelectFilter } = this.props;
    const className = item === selected ? 'active' : '';

    return (
      <div className={className} onClick={(evt) => onSelectFilter(evt, item)}>
        {item}
      </div>
    );
  }
}

export default Button;
