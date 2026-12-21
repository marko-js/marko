// tags/child.marko
const $template$2 = "";
const $walks$2 = "";
const $setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/child.marko/global/$global_brand#0", ($scope) => _return($scope, $scope.$global.brand), "brand");
const $setup$2 = $setup__$global_brand;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$2));

// tags/wrapper.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `${_w0}<em> </em>`)("");
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&D l`)("");
const $name = /*@__PURE__*/ _var_from_global("__tests__/tags/wrapper.marko/var/name#0", ($scope, name) => _text($scope["#text/2"], name));
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $name);
}
var wrapper_default = /*@__PURE__*/ _template("__tests__/tags/wrapper.marko", $template$1, $walks$1, $setup$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<!><button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&%b b`)($walks$1);
const $if_content__setup = ($scope) => $setup$1($scope["#childScope/0"]);
const $if = /*@__PURE__*/ _if("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/3", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
