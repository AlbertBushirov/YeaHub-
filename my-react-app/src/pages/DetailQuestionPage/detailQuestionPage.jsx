import "./detailQuestionPage.scss";

import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import { ListButtons } from "../../components/listButtons/listButtons";

export function DetailQuestionPage({ questions, actions, setTitle }) {
  const { title } = useParams();
  const navigate = useNavigate();

  if (!questions || !questions.data) {
    return <div>Загрузка данных...</div>;
  }

  const decodedUrlTitle = decodeURIComponent(title).trim();

  const currentIndex = questions.data.findIndex(
    (q) => String(q.slug).trim() === decodedUrlTitle,
  );

  if (currentIndex === -1) {
    return <div>Вопрос не найден</div>;
  }

  const question = questions.data[currentIndex];

  const prevQuestion = questions.data[currentIndex - 1];
  const nextQuestion = questions.data[currentIndex + 1];

  const close = () => {
    navigate(`/questions/${question.questionSpecializations?.[0].slug}`);
  };

  const handlePrev = () => {
    if (prevQuestion) {
      navigate(
        `/questions/${prevQuestion.questionSpecializations?.[0].slug}/${encodeURIComponent(prevQuestion.slug)}`,
      );
    }
  };

  const handleNext = () => {
    if (nextQuestion) {
      navigate(
        `/questions/${nextQuestion.questionSpecializations?.[0].slug}/${encodeURIComponent(nextQuestion.slug)}`,
      );
    }
  };

  return (
    <main>
      <a onClick={close} style={{ cursor: "pointer" }}>
        Назад
      </a>
      <div className="detail_question">
        <div className="detail_question__title_conteiner">
          <h1>{question.title}</h1>
          <p>{question.description}</p>
        </div>

        <div className="detail_question__navigation">
          <button
            onClick={handlePrev}
            disabled={!prevQuestion}
            className="navigation-btn"
          >
            Предыдущий
          </button>
          <button
            onClick={handleNext}
            disabled={!nextQuestion}
            className="navigation-btn"
          >
            Следующий
          </button>
        </div>

        <article>
          <h2>Краткий ответ</h2>
          <div
            className="server-html-content"
            dangerouslySetInnerHTML={{ __html: question.shortAnswer || "" }}
          />
        </article>
        <article>
          <h2>Развёрнутый ответ</h2>
          <div
            className="server-html-content"
            dangerouslySetInnerHTML={{ __html: question.longAnswer || "" }}
          />
        </article>
      </div>
      <aside className="filter">
        <span>Уровень</span>
        <ul className="description__params">
          <span>Рейтинг: {question.rate}</span>
          <span>Сложность: {question.complexity}</span>
        </ul>

        <ListButtons
          name="Навыки:"
          title="title"
          buttons={question.questionSkills}
        />
        <ListButtons
          name="Ключевые слова:"
          title="none"
          buttons={question.keywords}
        />
      </aside>
    </main>
  );
}
