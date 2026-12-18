import { useState, useEffect, useCallback, useRef } from "react";

export function useApiData(apiFn, options = {}) {

    const { initialData = null, validate, enabled = true } = options;
    const [data, setData] = useState(initialData);
    const [loading, setLoading] = useState(enabled);
    const [error, setError] = useState(null);
    
    const validateRef = useRef(validate);
    validateRef.current = validate;

    const fetchData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await apiFn();
            const v = validateRef.current;
            if(!v || v(result)) {
                setData(result?.msg ?? result);
            }
            return result;
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, [apiFn]);

    useEffect(() => {
        if (!enabled) return;
        fetchData();
    }, [enabled, fetchData]);

    return { data, loading, error, refetch: fetchData };
}