class Api::EventsController < ApplicationController
  skip_before_action :require_authentication

  PER_PAGE = 5

  def index
    page = (params[:page] || 1).to_i
    page = 1 if page < 1

    scope = Event.upcoming
    scope = scope.where("title ILIKE ?", "%#{params[:search]}%") if params[:search].present?
    scope = scope.where("location ILIKE ?", "%#{params[:location]}%") if params[:location].present?
    scope = scope.where(date: params[:date]) if params[:date].present?
    total_count = scope.count
    total_pages = (total_count / PER_PAGE.to_f).ceil
    total_pages = 1 if total_pages == 0

    events = scope.offset((page - 1) * PER_PAGE).limit(PER_PAGE)

    render json: {
      events: events.map { |event| serialize_event(event) },
      meta: {
        current_page: page,
        total_pages: total_pages,
        total_count: total_count,
        per_page: PER_PAGE
      }
    }
  end

  private

  def serialize_event(event)
    {
      id: event.id,
      title: event.title,
      date: event.date,
      description: event.description,
      location: event.location,
      cover_picture_url: event.cover_picture.attached? ? url_for(event.cover_picture) : nil
    }
  end
end
