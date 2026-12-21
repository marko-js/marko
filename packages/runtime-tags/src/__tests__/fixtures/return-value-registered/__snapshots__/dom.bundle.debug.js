// tags/getter.marko
const $template$1 = "";
const $walks$1 = "";
const $getter2 = /*@__PURE__*/ _const("getter", ($scope) => _return($scope, $scope.getter));
function $setup$1($scope) {
	$getter2($scope, $getter);
}
function $getter() {
	return "hello";
}
_resumed["__tests__/tags/getter.marko/fn/$getter#0"] = $getter;
var getter_default = /*@__PURE__*/ _template("__tests__/tags/getter.marko", "", "", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<div></div>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}& b`)("");
const $get__script = _script("__tests__/template.marko/effect/get#0", ($scope) => _debug_el_read($scope["#div/2"]).textContent = $scope.get());
const $get = /*@__PURE__*/ _const("get", $get__script);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	_var($scope, "#childScope/0", $get);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
