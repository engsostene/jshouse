// A basic file for learning React components and code.

// Static rendering: this component always returns the same content.
export function App() {
    return (
        <div>
            <h1>Welcome to learning React</h1>
            <p>Learned by Sostene</p>
        </div>
    );
}

// Dynamic rendering: the content changes according to the isLoggedIn value.
export function LogApp() {
    const isLoggedIn = true;

    return (
        <div>
            <h1>AlcheConnect Platform</h1>
            {/* A ternary expression chooses one of two pieces of JSX. */}
            {isLoggedIn ? (
                <h2>Welcome back to our Platform</h2>
            ) : (
                <h2>Please log in to continue</h2>
            )}
        </div>
    );
}

// The same conditional idea, written with an if statement before returning JSX.
export function IfLogApp() {
    const isLoggedIn = true;

    if (isLoggedIn) {
        return (
            <div>
                <h1>Welcome to AlcheConnect Platform</h1>
                <h2>Welcome back to our Platform</h2>
            </div>
        );
    }

    return (
        <div>
            <h1>Welcome to AlcheConnect Platform</h1>
            <h2>Please log in to continue</h2>
        </div>
    );
}

// CONTEXT API
// Context lets a value (such as the current user) be read by deeply nested
// components without passing it through every component as a prop.
import { createContext, useContext } from 'react';

// This is the shape of the value we expect to place in the context.
// Replace these example fields with the fields used by your application.
// JSDoc documents the shape for editors while keeping this file valid JavaScript.
/**
 * @typedef {{ id: string, name: string }} User
 */

// createContext makes the shared context object. `undefined` is the default
// value, used whenever a component is rendered without a matching Provider.
// The default is intentionally undefined so the hook below can detect that case.
export const DashboardContext = createContext(undefined);

// This custom hook is the one place components use to read the current user.
export function useUserContext() {
    // useContext reads the nearest DashboardContext.Provider value above this
    // component in the React tree. React updates the component when it changes.
    const user = useContext(DashboardContext);

    // Catch a missing Provider early and show a useful error instead of letting
    // the component fail later when it tries to access user properties.
    if (user === undefined) {
        throw new Error('useUserContext must be used inside a DashboardContext.Provider');
    }

    // Return the provided user so the component can use fields like user.name.
    return user;
}

// Example of providing the value from a parent component:
// <DashboardContext.Provider value={{ id: '1', name: 'Sostene' }}>
//     <Dashboard />
// </DashboardContext.Provider>
// A child rendered inside Dashboard can call useUserContext() to get that user.
