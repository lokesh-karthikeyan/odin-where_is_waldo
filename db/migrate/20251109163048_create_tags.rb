class CreateTags < ActiveRecord::Migration[8.1]
  def change
    create_table :tags do |t|
      t.string :label
      t.float :x
      t.float :y
      t.references :character, null: false, foreign_key: true

      t.timestamps
    end
  end
end
