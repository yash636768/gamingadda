import React, { createContext, useContext, useState, useMemo } from 'react';

const BuilderContext = createContext();

export const BuilderProvider = ({ children }) => {
    const [build, setBuild] = useState({
        cpu: null,
        gpu: null,
        motherboard: null,
        ram: null,
        storage: null,
        psu: null,
        case: null
    });

    const totalPrice = useMemo(() => {
        return Object.values(build).reduce((acc, part) => acc + (part?.price || 0), 0);
    }, [build]);

    const estimatedPower = useMemo(() => {
        let power = 50; // Base power for fans, etc.
        if (build.cpu) power += (build.cpu.specs.power || 125);
        if (build.gpu) power += (build.gpu.specs.power || 250);
        return power;
    }, [build]);

    const checkCompatibility = () => {
        const issues = [];

        if (build.cpu && build.motherboard) {
            if (build.cpu.specs.socket !== build.motherboard.specs.socket) {
                issues.push(`CPU socket (${build.cpu.specs.socket}) does not match Motherboard socket (${build.motherboard.specs.socket}).`);
            }
        }

        if (build.psu && estimatedPower > build.psu.specs.wattage) {
            issues.push(`Estimated power usage (${estimatedPower}W) exceeds PSU capacity (${build.psu.specs.wattage}W).`);
        }

        return issues;
    };

    const selectPart = (category, part) => {
        setBuild(prev => ({ ...prev, [category]: part }));
    };

    const resetBuild = () => {
        setBuild({
            cpu: null,
            gpu: null,
            motherboard: null,
            ram: null,
            storage: null,
            psu: null,
            case: null
        });
    };

    return (
        <BuilderContext.Provider value={{
            build, selectPart, totalPrice, estimatedPower, checkCompatibility, resetBuild
        }}>
            {children}
        </BuilderContext.Provider>
    );
};

export const useBuilder = () => useContext(BuilderContext);
