// tags/wide.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = ($_) => {};
const $inputhrefamain_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $inputhrefamain_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wide.marko/subscribe/input_content#1", "input_content/7", ($scope) => $inputhrefamain_content__dynamicTag($scope, $scope._._.input_content), ($scope) => $scope._._, "__tests__/tags/wide.marko/subscribers/input_content#4", 0);
const $inputhrefamain_content__setup = $inputhrefamain_content__input_content;
const $inputhrefamain_content = /*@__PURE__*/ _content("__tests__/tags/wide.marko/content#0", "<!><!><!>", "b%", $inputhrefamain_content__setup);
const $if_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputhrefamain_content);
const $if_content__input_href = /*@__PURE__*/ _register("__tests__/tags/wide.marko/setup/input_href#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__dynamicTag($scope, $scope._.input_href ? "a" : "main", ($_) => ({
	class: "wide",
	href: $scope._.input_href
}))));
const $if_content__setup = $if_content__input_href;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_open = ($scope, input_open) => $if($scope, input_open ? 0 : 1);
const $input$2 = ($scope, input) => {
	$input_open($scope, input.open);
	$input_href$1($scope, input.href);
	$input_content($scope, input.content);
};
const $input_href$1 = /*@__PURE__*/ _const("input_href", $if_content__input_href);
const $input_content__closure = /*@__PURE__*/ _closure($inputhrefamain_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var wide_default = /*@__PURE__*/ _template("__tests__/tags/wide.marko", $template$2, "b%c", 0, $input$2);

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
const $inputwideWidep_content__input_user = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_user#1", "input_user/7", ($scope) => $input_user$1($scope["#childScope/0"], $scope._.input_user), 0, "__tests__/template.marko/subscribers/input_user#3", 0);
const $inputwideWidep_content__setup = $inputwideWidep_content__input_user;
const $inputwideWidep_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l"), $inputwideWidep_content__setup);
_content_closures_resume($inputwideWidep_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputwideWidep_content);
const $input_wide__OR__input_href = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_wide+input_href#2", 5, ($scope) => $dynamicTag($scope, $scope.input_wide ? wide_default : "p", ($_) => ({
	open: true,
	href: $scope.input_href
})));
const $input_wide = /*@__PURE__*/ _const("input_wide", $input_wide__OR__input_href);
const $input_href = /*@__PURE__*/ _const("input_href", $input_wide__OR__input_href);
const $input = ($scope, input) => {
	$input_wide($scope, input.wide);
	$input_href($scope, input.href);
	$input_user($scope, input.user);
};
const $input_user__closure = /*@__PURE__*/ _closure($inputwideWidep_content__input_user);
const $input_user = /*@__PURE__*/ _const("input_user", $input_user__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
