require "test_helper"

class UserTest < ActiveSupport::TestCase
  test "invalid without name" do
    user = User.new(name: nil, duration: "01:00:00")
    assert_not user.valid?
    assert_includes user.errors[:name], "can't be blank"
  end

  test "valid with default duration" do
    user = User.new(name: "Example User")
    assert user.valid?
    assert_equal "00:00:00", user.duration
  end
end

