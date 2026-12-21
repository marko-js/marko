// tags/parent-el.marko
const $template$1 = "<!--Body Text-->";
const $walks$1 = " b";
const $tagName = /*@__PURE__*/ _let("tagName/1", ($scope) => _return($scope, $scope.tagName));
const $setup__script = _script("__tests__/tags/parent-el.marko/effect#0", ($scope) => $tagName($scope, _debug_el_read($scope["#comment/0"]).parentElement.tagName));
function $setup$1($scope) {
	$tagName($scope);
	$setup__script($scope);
}
var parent_el_default = /*@__PURE__*/ _template("__tests__/tags/parent-el.marko", $template$1, " b", /*@__PURE__*/ _debug_return_setup($setup$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<div>${_w0} </div><span>${_w1} </span>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D0${_w0}& lD0${_w1}& l`)(" b", " b");
const $divName = _var_resume("__tests__/template.marko/var/divName#0", ($scope, divName) => _text($scope["#text/2"], divName));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$setup$1($scope["#childScope/3"]);
	_var($scope, "#childScope/0", $divName);
	_var($scope, "#childScope/3", $spanName);
}
const $spanName = _var_resume("__tests__/template.marko/var/spanName#1", ($scope, spanName) => _text($scope["#text/5"], spanName));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
