Rails.application.routes.draw do
  mount_avo

  resource :session
  resources :passwords, param: :token

  namespace :api do
    resources :events, only: [:index]
  end

  root "home#index"

  get "up" => "rails/health#show", as: :rails_health_check
end
