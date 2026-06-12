import {createContext, useContext, } from 'react';

export const AppContext = createContext({
    regio: 'midden',
    schooljaar: '',
    vakanties: [],
    loading: false,
    updateRegio: () => {},
    updateSchooljaar: () => {},
    fetchVakanties: () => {},
});

export const useAppContext = () => useContext(AppContext);