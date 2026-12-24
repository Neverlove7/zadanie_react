import { useEffect, useState } from 'react'

import './App.css'

type User = {
  id: number
  name: string
  email: string
  company: {
    name: string
  }
}

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Не удалось загрузить пользователей. Попробуйте позже.')
        }

        const data: User[] = await response.json()
        setUsers(data)
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Произошла неизвестная ошибка при загрузке данных.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }

    void loadUsers()

    return () => controller.abort()
  }, [])

  return (
    <main className="users-page">
      <header className="page-header">
        <p className="eyebrow">Справочник</p>
        <h1>Пользователи</h1>
        <p className="page-description">Контактные данные пользователей</p>
      </header>

      {isLoading && (
        <p className="status-message" role="status">
          Загрузка пользователей...
        </p>
      )}

      {error && (
        <p className="status-message error-message" role="alert">
          {error}
        </p>
      )}

      {!isLoading && !error && (
        <section className="user-grid" aria-label="Список пользователей">
          {users.map((user) => (
            <article className="user-card" key={user.id}>
              <h2>{user.name}</h2>
              <p>
                <span className="field-label">Email</span>
                <a href={`mailto:${user.email}`}>{user.email}</a>
              </p>
              <p>
                <span className="field-label">Компания</span>
                <span>{user.company.name}</span>
              </p>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default App
