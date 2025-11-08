require "test_helper"

class HomeControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get home_index_url
    assert_response :success
  end

  test 'should get sunny' do
    get home_sunny_url
    assert_response :success
  end

  test 'should get winter' do
    get home_winter_url
    assert_response :success
  end

  test 'should redirect unknown route to home page' do
    get '/non-existent-path'
    assert_response :redirect
    follow_redirect!
    assert_equal '/', path
  end
end
