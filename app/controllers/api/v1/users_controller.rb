module Api
  module V1
    class UsersController < ApplicationController
      skip_before_action :verify_authenticity_token

      def create
        user = User.new(user_params)

        if user.save
          render json: { status: "success", user: user }, status: :created
        else
          render json: { status: "error", errors: user.errors.full_messages }, status: :unprocessable_entity
        end
      end

      def index
        users = User.order(:duration)
        render json: users
      end

      def lowest_duration
        user = User.order(:duration).first
        if user
          render json: { user: user }
        else
          render json: { user: { duration: "00:00:00" } }
        end
      end

      private

      def user_params
        params.require(:user).permit(:name, :duration)
      end
    end
  end
end
