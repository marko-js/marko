// tags/make.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = ($_) => {};
const $get = /*@__PURE__*/ _const("get", ($scope) => _return($scope, $scope.get()));
const $input_title$1 = /*@__PURE__*/ _const("input_title", ($scope) => $get($scope, () => "v:" + $scope.input_title));
const $input$1 = ($scope, input) => $input_title$1($scope, input.title);
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", "", "", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<button class=call>call</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b b`)("");
const $x = _var_resume("__tests__/template.marko/var/x#0", /*@__PURE__*/ _const("x"));
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	document.getElementById("out").textContent = $scope.x;
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $x);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
