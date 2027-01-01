import { useId, type ComponentProps } from "react";

type FormFieldProps = ComponentProps<"input"> & {
    label: string;
    error?: string;
};

export default function FormField({ label, error, ...props }: FormFieldProps) {
    const id = useId(); // unique id links label, input and error
    const errorId = `${id}-error`;
  
    return (
        <div>
            <label htmlFor={id} className="text-sm font-medium">
                {label}
            </label>
            <input
                {...props}
                id={id}
                aria-invalid={!!error}
                aria-describedby={error ? errorId : undefined}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-base outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 aria-invalid:border-red-500 sm:py-2.5 sm:text-sm"
            />
            {error && (
                <p id={errorId} className="mt-1 text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}