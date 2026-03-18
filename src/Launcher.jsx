import React, { useState } from 'react';
import App from './App';
import { LoginScreen } from './modals/LoginScreen';

const ErrorBoundary = class extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: '20px', background: '#fee', color: '#c00' }}>
                    <h2>오류가 발생했습니다.</h2>
                    <details style={{ whiteSpace: 'pre-wrap' }}>
                        {this.state.error && this.state.error.toString()}
                    </details>
                </div>
            );
        }
        return this.props.children;
    }
};

const Launcher = () => {
    const [userRole, setUserRole] = useState(null);
    const [userKey, setUserKey] = useState(null);

    const handleLogin = (role, key) => {
        setUserRole(role);
        setUserKey(key);
    };

    if (!userRole) {
        return <LoginScreen onLogin={handleLogin} />;
    }

    return (
        <ErrorBoundary>
            <App userRole={userRole} userKey={userKey} />
        </ErrorBoundary>
    );
};

export default Launcher;
