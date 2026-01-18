import users from '../../data/users.json';
import type { User } from '../../data/types';

export default function AndrewPage() {
  
  const usersData: User[] = users;
  
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-orange-800 mb-6">
          Страница Андрея! 
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Вот что получилось:
          </h2>
          
          <div className="space-y-4">
            {usersData.map((user) => (
              <div 
                key={user.id}
                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-orange-600 font-bold">
                      {user.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">
                      {user.name} {user.familia}
                    </h3>
                    <p className="text-sm text-gray-500">
                      ID: {user.id},
                      имя: {user.name},
                      фамилия: {user.familia}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-orange-700">
              Всего пользователей: <span className="frnt-bold">{usersData.length}</span>
            </p>
          </div>
        </div>
        
 
      </div>
    </div>
  );
}