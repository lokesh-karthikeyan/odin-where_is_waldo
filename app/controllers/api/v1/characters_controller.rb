module Api
  module V1
    class CharactersController < ApplicationController
      skip_before_action :verify_authenticity_token

      def validate
        character_name = params[:character]
        x = params[:x].to_f
        y = params[:y].to_f
        tag_label = params[:imageTag]

        character = Character.find_by(name: character_name.downcase)
        tag = character&.tags&.find_by(label: tag_label)

        threshold = 0.03
        dx = tag ? (tag.x - x).abs : nil
        dy = tag ? (tag.y - y).abs : nil
        correct = character && tag && dx <= threshold && dy <= threshold

        render json: { correct: correct }
      end
    end
  end
end
