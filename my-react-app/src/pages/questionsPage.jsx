import { Pagination } from "../components/pagination/pagination";
import { QuestionsList } from "../components/questionsList/questionsList";
import { Filter } from "../components/filter/filter";
import { useState, useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

export function QuestionsPage({
  questions,
  pageNumber,
  setPageNumber,
  values,
  actions,
  data,
  title,
  setTitle,
}) {
  const { spec } = useParams();

  return (
    <>
      <main>
        <div className="question_list">
          <h1>{`Вопросы ${title}`}</h1>
          <hr />
          <QuestionsList spec={spec} questions={questions} />
          <Pagination page={pageNumber} total={24} onChange={setPageNumber} />
        </div>
        <Filter
          values={values}
          actions={actions}
          data={data}
          setTitle={setTitle}
        ></Filter>
      </main>
    </>
  );
}
