class CreateUsers < ActiveRecord::Migration[8.1]
  def change
    create_table :users do |t|
      t.string :name, null: false
      t.string :duration, null: false, default: -> { "'00:00:00'" }

      t.timestamps
    end
  end
end
