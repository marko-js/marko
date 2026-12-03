// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&`)($walks$1, $walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/1"]);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// tags/locale.marko
const $template = "<button> </button>";
const $walks = " D l";
const fallback = "en";
const $shared_content__locale = /*@__PURE__*/ _let("locale/0", ($scope) => _return($scope, $scope.locale));
const $shared_content__setup = ($scope) => {
	_return_change($scope, $valueChange($scope));
	$shared_content__locale($scope, $scope.$global.locale || fallback);
};
const $shared = /*@__PURE__*/ _shared("#shared/2", "__tests__/tags/locale.marko_0_#shared#2/shared", ($_) => $locale, 0, 0, $shared_content__setup);
const $locale = _shared_var_resume("__tests__/tags/locale.marko_0_locale#4/var", ($scope, locale) => _text($scope["#text/1"], locale), "#shared/2");
const $setup__script = _script("__tests__/tags/locale.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope["BranchScopes:#shared/2"], "fr", "locale");
}));
function $setup($scope) {
	$shared($scope);
	$setup__script($scope);
}
const $valueChange = ($scope) => function(next) {
	$shared_content__locale($scope, next);
};
_resumed["__tests__/tags/locale.marko_1/valueChange"] = $valueChange;
var locale_default = /*@__PURE__*/ _template("__tests__/tags/locale.marko", $template, $walks, $setup);
