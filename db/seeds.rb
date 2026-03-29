# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

User.find_or_create_by!(email_address: "admin@example.com") do |user|
  user.password = "password123"
  user.password_confirmation = "password123"
end

events = [
  { title: "Noite Clandestina Vol. 1", date: Date.today + 3,  location: "Armazém 7, São Paulo",       description: "Abertura da temporada com sets de house e techno." },
  { title: "Deep Signal",             date: Date.today + 5,  location: "Clube Noir, Rio de Janeiro",  description: "Uma noite dedicada ao deep techno e ambient industrial." },
  { title: "Frequência Oculta",       date: Date.today + 8,  location: "Bunker SP, São Paulo",        description: "Sons eletrônicos experimentais em ambiente underground." },
  { title: "Transmissão 01",          date: Date.today + 10, location: "La Casa, Belo Horizonte",     description: "Primeira transmissão do ano com artistas convidados." },
  { title: "Ritual Eletrônico",       date: Date.today + 12, location: "Armazém 7, São Paulo",        description: "Cerimônia sonora com DJs nacionais e internacionais." },
  { title: "Sinal Perdido",           date: Date.today + 15, location: "Espaço Z, Curitiba",          description: "Festival de música eletrônica em espaço industrial." },
  { title: "Subfrequência",           date: Date.today + 18, location: "Clube Noir, Rio de Janeiro",  description: "Bass music, dubstep e experimentações sonoras." },
  { title: "Noite Clandestina Vol. 2",date: Date.today + 20, location: "Bunker SP, São Paulo",        description: "Segunda edição com line-up surpresa." },
  { title: "Campo de Força",          date: Date.today + 22, location: "Hangar 5, Porto Alegre",      description: "Techno de alta voltagem em galpão industrial." },
  { title: "Frequência Proibida",     date: Date.today + 25, location: "La Casa, Belo Horizonte",     description: "Música eletrônica alternativa e performances ao vivo." },
  { title: "Onda Negra",              date: Date.today + 28, location: "Armazém 7, São Paulo",        description: "Dark techno e EBM em uma noite de experimentação." },
  { title: "Transmissão 02",          date: Date.today + 31, location: "Espaço Z, Curitiba",          description: "Segunda transmissão com convidados internacionais." },
  { title: "Sistema Fantasma",        date: Date.today + 35, location: "Bunker SP, São Paulo",        description: "Noite dedicada ao techno minimalista e hypnótico." },
  { title: "Ruído Branco",            date: Date.today + 38, location: "Clube Noir, Rio de Janeiro",  description: "Noise, industrial e eletrônica experimental." },
  { title: "Noite Clandestina Vol. 3",date: Date.today + 42, location: "Hangar 5, Porto Alegre",      description: "Encerramento da temporada com grandes nomes do cenário." },
]

events.each do |attrs|
  Event.find_or_create_by!(title: attrs[:title], date: attrs[:date]) do |e|
    e.location    = attrs[:location]
    e.description = attrs[:description]
  end
end
