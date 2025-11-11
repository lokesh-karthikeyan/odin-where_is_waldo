# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end
# Clear old data if needed
Character.destroy_all
Tag.destroy_all

# Create characters
waldo      = Character.create!(name: "waldo")
wenda      = Character.create!(name: "wenda")
whitebeard = Character.create!(name: "whitebeard")
odlaw      = Character.create!(name: "odlaw")

# Sunny tags
Tag.create!(label: "sunny", x: 0.6242883825700075, y: 0.3723183014640301, character: waldo)
Tag.create!(label: "sunny", x: 0.7825993885931346, y: 0.3990493593508669, character: wenda)
Tag.create!(label: "sunny", x: 0.2646860068975649, y: 0.3578389784419935, character: whitebeard)
Tag.create!(label: "sunny", x: 0.09706258875543027, y: 0.35115621397028435, character: odlaw)

# Snowy tags (new ones you provided)
Tag.create!(label: "snowy", x: 0.49104925532882354, y: 0.40709941829719726, character: wenda)
Tag.create!(label: "snowy", x: 0.8563823461514246, y: 0.7276352899700335, character: waldo)
Tag.create!(label: "snowy", x: 0.31196440688637206, y: 0.6385113696456901, character: odlaw)
Tag.create!(label: "snowy", x: 0.06482731603578899, y: 0.764864269346025, character: whitebeard)
