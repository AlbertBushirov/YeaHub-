import "./App.scss";

import { Routes, Route } from "react-router-dom";
import { useState } from "react";

import { QuestionsContainer } from "../QuestionsContainer/QuestionsContainer";
import { Layout } from "../../components/layout/Layout";
import { useFilterState } from "../hooks/useFilterState";

function App() {
  const [filterValues, filterActions] = useFilterState();
  const [title, setTitle] = useState("React, JavaScript");

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route
          path="questions/:spec?/*"
          element={
            <QuestionsContainer
              filterValues={filterValues}
              filterActions={filterActions}
              title={title}
              setTitle={setTitle}
            />
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
