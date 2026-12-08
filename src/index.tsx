import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { store } from "./store/store";
import { Provider } from "react-redux";
import "./index.css"
import App from "./App";

const root = createRoot(document.getElementById('root')!);
root.render(
    <StrictMode>
        <Provider store={store}>
            <App/>
        </Provider>
    </StrictMode>

)