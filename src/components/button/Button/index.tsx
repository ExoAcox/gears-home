import colors from "@styles/theme/colors.json";
import { useMemo } from "react";
import useRipple from "use-ripple-hook";

import { tw } from "@functions/style";

import { Spinner } from "@components/loader";

interface Button {
    children?: React.ReactNode;
    onClick?: React.MouseEventHandler;
    color?: "primary" | "secondary";
    variant?: "filled" | "ghost" | "nude";
    type?: "button" | "submit";
    rippleColor?: string;
    hoverColor?: string;
    className?: string;
    labelClassName?: string;
    loading?: boolean;
    disabled?: boolean;
}

const getColor = (color: string) => {
    switch (color) {
        case "secondary":
            return "text-white bg-primary-900 border-primary-900";
        default:
            return "text-white bg-tertiary-500 border-tertiary-500";
    }
};

const getVariant = (variant: string, color: string) => {
    switch (variant) {
        case "ghost":
            return `bg-base-white ${color === "primary" ? "text-tertiary-500" : "text-primary-900"}`;
        case "nude":
            return `bg-transparent border-transparent ${color === "primary" ? "text-tertiary-500" : "text-primary-900"}`;
        default:
            return `text-base-white`;
    }
};

const Button: React.FC<Button> = ({
    children,
    onClick,
    color = "primary",
    variant = "filled",
    type = "button",
    rippleColor,
    hoverColor,
    className,
    labelClassName,
    loading = false,
    disabled = false,
}) => {
    const [buttonRef, event] = useRipple({ color: rippleColor || "rgba(0, 0, 0, 0.1)", disabled: variant === "nude" });

    const buttonProps = { onClick, type };

    const classNameFinal = useMemo(
        () =>
            tw(
                `flex group shrink-0 font-semibold items-center text-cs justify-center gap-2 whitespace-nowrap relative rounded-xl border w-fit h-fit px-3.5 py-2 overflow-hidden`,
                getColor(color),
                getVariant(variant, color),
                disabled && `disabled:opacity-50`,
                className
            ),
        [className, disabled, color, variant]
    );

    const hoverColorFinal = useMemo(() => {
        if (hoverColor) return hoverColor;

        if (variant === "filled" || color === "secondary") {
            return "bg-black/5";
        } else {
            return "bg-primary-500/5";
        }
    }, [hoverColor, color, variant]);

    return (
        <button
            data-testid="button-test"
            className={classNameFinal}
            ref={buttonRef}
            onMouseDown={event}
            disabled={loading || disabled}
            {...buttonProps}
        >
            <div className={tw("flex items-center gap-1", labelClassName)}>{loading ? "Loading ..." : children}</div>
            {/* {loading && (
                <Spinner
                    color={variant === "filled" ? "#fff" : color === "primary" ? colors["primary-500"] : colors["tertiary-500"]}
                    className="absolute -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2"
                    size={buttonRef.current?.offsetHeight ? (buttonRef.current?.offsetHeight / 10) * 6 : undefined}
                />
            )} */}
            <div
                className={tw(
                    "absolute invisible left-0 top-0 w-full h-full group-hover:visible",
                    disabled && "group-hover:invisible",
                    hoverColorFinal
                )}
            />
        </button>
    );
};

export default Button;
