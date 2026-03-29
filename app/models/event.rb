class Event < ApplicationRecord
  has_one_attached :cover_picture

  validates :title, :date, :location, presence: true
  scope :upcoming, -> { where("date >= ?", Time.zone.today).order(:date, :id) }
end
