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
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputwideWidemain_content__input_user = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_user#1", "input_user/5", ($scope) => $input_user$1($scope["#childScope/0"], $scope._.input_user), 0, "__tests__/template.marko/subscribers/input_user#2", 0);
const $inputwideWidemain_content__setup = $inputwideWidemain_content__input_user;
const $inputwideWidemain_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $inputwideWidemain_content__setup);
_content_closures_resume($inputwideWidemain_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwideWidemain_content);
const $input_wide = ($scope, input_wide) => $dynamicTag($scope, input_wide ? wide_default : "main");
const $input = ($scope, input) => {
	$input_wide($scope, input.wide);
	$input_user($scope, input.user);
};
const $input_user__closure = /*@__PURE__*/ _closure($inputwideWidemain_content__input_user);
const $input_user = /*@__PURE__*/ _const("input_user", $input_user__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
