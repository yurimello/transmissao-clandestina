class Avo::Resources::Event < Avo::BaseResource
  self.attachments = [:cover_picture]

  def fields
    field :id, as: :id
    field :title, as: :text, required: true
    field :date, as: :date, required: true
    field :location, as: :text, required: true
    field :description, as: :textarea
    field :cover_picture, as: :file, accept: "image/*"
  end
end
