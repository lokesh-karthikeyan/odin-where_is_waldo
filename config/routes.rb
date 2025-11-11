Rails.application.routes.draw do
  root "home#index", as: :home_index

  get '/sunny', to: 'home#sunny', as: :home_sunny
  get '/winter', to: 'home#winter', as: :home_winter
  get '/leaderboard', to: 'home#leaderboard', as: :leaderboard

  namespace :api do
    namespace :v1 do
      post 'characters/validate', to: 'characters#validate'

      resources :users, only: [:create, :index] do
        collection do
          get :lowest_duration
        end
      end
    end
  end

  get "*path", to: redirect('/')

  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
