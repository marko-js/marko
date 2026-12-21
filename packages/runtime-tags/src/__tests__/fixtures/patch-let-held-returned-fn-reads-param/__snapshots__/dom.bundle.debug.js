// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&`)(" b");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_title = ($scope, input_title) => $input_title$1($scope["#childScope/0"], input_title);
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/make.marko
const $template = "<button class=call>call</button>";
const $walks = " b";
const $held = _fill_resume("__tests__/tags/make.marko/fill/held#2", /*@__PURE__*/ _fill_let("held/6"));
const $go2 = /*@__PURE__*/ _const("go", ($scope) => $held($scope, (() => $scope.go)()));
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $go2($scope, $go($scope)));
const $setup__script = _script("__tests__/tags/make.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.held();
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed[_filled_id("__tests__/tags/make.marko/fn/$go#0 input_title")] = $go;
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", $template, " b", $setup, $input);
