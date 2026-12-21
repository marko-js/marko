// tags/tagger/index.marko
const $template$1 = "<span>t</span>";
const $walks$1 = "b";
const $g = /*@__PURE__*/ _const("g", ($scope) => _return($scope, $scope.g));
const $setup__$global_locale = /*@__PURE__*/ _fill_global("__tests__/tags/tagger/index.marko/global/$global_locale#0", ($scope) => $g($scope, $scope.$global.locale + "!"), "locale");
const $setup$1 = $setup__$global_locale;
var tagger_default = /*@__PURE__*/ _template("__tests__/tags/tagger/index.marko", $template$1, "b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}<p> </p></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D0${_w0}&D m`)("b");
const $tag = /*@__PURE__*/ _var_from_global("__tests__/template.marko/var/tag#0", ($scope, tag) => _text($scope["#text/2"], tag));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $tag);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
