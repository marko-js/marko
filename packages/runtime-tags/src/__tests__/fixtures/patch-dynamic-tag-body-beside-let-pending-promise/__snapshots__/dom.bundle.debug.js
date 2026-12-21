// tags/wide.marko
const $template$2 = "<main class=wide><!></main>";
const $walks$2 = "D%l";
const $setup$2 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag$1;
const $input$2 = ($scope, input) => $input_content($scope, input.content);
var wide_default = /*@__PURE__*/ _template("__tests__/tags/wide.marko", $template$2, "D%l", 0, $input$2);

// tags/badge.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_user_name = ($scope, input_user_name) => _text($scope["#text/0"], input_user_name);
const $input$1 = ($scope, input) => $input_user$1($scope, input.user);
const $input_user$1 = ($scope, input_user) => $input_user_name($scope, input_user?.name);
var badge_default = /*@__PURE__*/ _template("__tests__/tags/badge.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = "<!><!><button>log</button>";
const $walks = "b%b b";
const $inputwideWidemain_content__input_user = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_user#2", "input_user/8", ($scope) => $input_user$1($scope["#childScope/0"], $scope._.input_user), 0, "__tests__/template.marko/subscribers/input_user#4", 0);
const $inputwideWidemain_content__setup = $inputwideWidemain_content__input_user;
const $inputwideWidemain_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $inputwideWidemain_content__setup);
_content_closures_resume($inputwideWidemain_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwideWidemain_content);
const $input_wide = ($scope, input_wide) => $dynamicTag($scope, input_wide ? wide_default : "main");
const $items = _fill_resume("__tests__/template.marko/fill/items#3", /*@__PURE__*/ _fill_let("items/7"));
const $input_items = $items;
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$scope.items.then(console.log);
}));
const $setup = $setup__script;
const $input = ($scope, input) => {
	$input_wide($scope, input.wide);
	$input_user($scope, input.user);
	$input_items($scope, input.items);
};
const $input_user__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_user);
const $input_user = /*@__PURE__*/ _const("input_user", $input_user__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
