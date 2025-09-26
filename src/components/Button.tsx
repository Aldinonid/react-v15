import * as React from "react";

interface ButtonProps {
    onClick: () => void;
    children?: React.ReactNode;
}

export class Button extends React.Component<ButtonProps> {
    constructor(props: ButtonProps) {
        super(props);
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        this.props.onClick();
    }

    render() {
        return (
        <button onClick={this.handleClick}>
            {this.props.children}
        </button>
        );
    }
}
