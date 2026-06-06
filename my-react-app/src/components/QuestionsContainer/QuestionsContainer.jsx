import { useEffect, useState } from "react";
import { Routes, Route, useParams } from "react-router-dom";

import { useFilterState } from "../hooks/useFilterState";
import { useFetchData } from "../hooks/useFetchData";

import { QuestionsPage } from "../../pages/questionsPage";
import { DetailQuestionPage } from "../../pages/DetailQuestionPage/detailQuestionPage";

export function QuestionsContainer({
  filterValues,
  filterActions,
  title,
  setTitle,
}) {
  const { spec: urlSpec } = useParams();

  useEffect(() => {
    const nextSpec = urlSpec || "";

    if (nextSpec !== filterValues.selectedSpec) {
      filterActions.setSelectedSpec(nextSpec);
    }
  }, [urlSpec, filterValues.selectedSpec, filterActions]);

  const currentFilters = {
    ...filterValues,
    spec: urlSpec || filterValues.selectedSpec,
  };
  const { questions, specializations, skills } = useFetchData(currentFilters);

  return (
    <Routes>
      <Route
        index
        element={
          <QuestionsPage
            questions={questions}
            pageNumber={filterValues.pageNumber}
            setPageNumber={filterActions.setPageNumber}
            values={filterValues}
            actions={filterActions}
            data={{ specializations, skills }}
            title={title}
            setTitle={setTitle}
          />
        }
      />

      <Route
        path=":title"
        element={
          <DetailQuestionPage
            questions={questions}
            actions={filterActions}
            setTitle={setTitle}
          />
        }
      />
    </Routes>
  );
}
