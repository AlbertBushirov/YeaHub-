import {
  Link,
  Outlet,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";

import "./questionList.scss";

export function QuestionsList({ questions, spec }) {
  return (
    <ul className="question_list__container">
      {questions?.data.map((q) => {
        return (
          <li key={q.title}>
            <details className="details">
              <summary>{q.title}</summary>
              <div className="details__params">
                <span>{`Рейтинг: ${q.rate}`}</span>
                <span>{`Сложность: ${q.complexity}`}</span>
              </div>
              <div>
                <img src={q.imageSrc} alt="" />
                <p>{q.shortAnswer}</p>
              </div>
              <Link to={`/questions/${spec}/${encodeURIComponent(q.slug)}`}>
                Подробнее
              </Link>
            </details>
          </li>
        );
      })}
    </ul>
  );
}
