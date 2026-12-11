import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from '@/App';
import Home from '@/pages/home/Home';
import Temp from '@/pages/temp/Temp';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

const RouteSwitch = () => {
    return (
        <BrowserRouter>
            <ErrorBoundary name="Portfolio App">
                <Routes>
                    <Route path="/" element={<App />}>
                        <Route index element={<Home />} />
                        <Route path="temp" element={<Temp />} />
                    </Route>
                </Routes>
            </ErrorBoundary>
        </BrowserRouter>
    );
};

export default RouteSwitch;