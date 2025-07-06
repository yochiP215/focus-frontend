import { useEffect, useState } from 'react';

/**
 * @file useDataLoader.ts
 * @description
 * A custom React hook to manage the state of asynchronous data loading.
 * It abstracts the boilerplate for handling loading, data, and error states.
 *
 * @template T - The type of the data being loaded.
 *
 * @param {() => Promise<T>} loaderFn - An async function that returns a Promise which resolves with the data.
 *
 * @returns {{data: T | null, loading: boolean, error: any}}
 * An object containing the fetched `data`, the `loading` status, and any `error` that occurred.
 */
export function useDataLoader<T>(loaderFn: () => Promise<T>) {
    // State for the fetched data.
    const [data, setData] = useState<T | null>(null);
    // State to track the loading status, initially true.
    const [loading, setLoading] = useState(true);
    // State for any potential errors during the process.
    const [error, setError] = useState<any>(null);

    // useEffect: Triggers the data loading logic on component mount or when loaderFn changes.
    useEffect(() => {
        // Flag to prevent state updates on an unmounted component (cleanup).
        let isMounted = true;

        // The async function that executes the data fetching.
        const load = async () => {
            setLoading(true); // Start the loading process.
            try {
                // Execute the provided loader function.
                const result = await loaderFn();
                // If the component is still mounted, update the data.
                if (isMounted) setData(result);
            } catch (err) {
                // If mounted, store the error.
                if (isMounted) setError(err);
            } finally {
                // Once finished (or on error), stop loading.
                if (isMounted) setLoading(false);
            }
        };

        load();

        // Cleanup function to run when the component unmounts.
        return () => {
            isMounted = false;
        };
    }, [loaderFn]); // The dependency array ensures the effect re-runs if `loaderFn` changes.

    // Return the state object for the consuming component.
    return { data, loading, error };
}