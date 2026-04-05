import SRButtonComponent from "src/ui/sr-button";

export default class DeleteButtonComponent extends SRButtonComponent {
    public constructor(
        container: HTMLElement,
        deleteClickHandler: () => void,
        classNames?: string[],
    ) {
        super(container, {
            classNames: ["sr-delete-button", ...(classNames ?? [])],
            icon: "trash-2",
            tooltip: "Delete card",
            onClick: () => {
                deleteClickHandler();
            },
        });
    }
}
