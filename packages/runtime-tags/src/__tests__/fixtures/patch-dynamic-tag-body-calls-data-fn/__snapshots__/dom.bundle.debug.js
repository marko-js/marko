// tags/link.marko
const $template$1 = "<a><!></a>";
const $walks$1 = " D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/1");
const $input_href$1 = ($scope, input_href) => _attr($scope["#a/0"], "href", input_href);
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_content = $dynamicTag$1;
const $input$1 = ($scope, input) => {
	$input_href$1($scope, input.href);
	$input_content($scope, input.content);
};
var link_default = /*@__PURE__*/ _template("__tests__/tags/link.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $inputonLinkspan_content__input_user = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_user#1", "input_user/7", ($scope) => _text($scope["#text/0"], $scope._.input_user.name()), 0, "__tests__/template.marko/subscribers/input_user#3", 0);
const $inputonLinkspan_content__setup = $inputonLinkspan_content__input_user;
const $inputonLinkspan_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<b> </b>", "D ", $inputonLinkspan_content__setup);
_content_closures_resume($inputonLinkspan_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputonLinkspan_content);
const $input_on__OR__input_href = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_href#2", 5, ($scope) => $dynamicTag($scope, $scope.input_on ? link_default : "span", ($_) => ({ href: $scope.input_href })));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_href);
const $input_href = /*@__PURE__*/ _const("input_href", $input_on__OR__input_href);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_href($scope, input.href);
	$input_user($scope, input.user);
};
const $input_user__closure = /*@__PURE__*/ _closure($inputonLinkspan_content__input_user);
const $input_user = /*@__PURE__*/ _const("input_user", $input_user__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);
