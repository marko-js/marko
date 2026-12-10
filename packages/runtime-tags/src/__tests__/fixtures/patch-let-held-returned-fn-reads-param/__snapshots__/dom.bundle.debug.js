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
const $held = _fill_let_resume("__tests__/tags/make.marko_0_held#6/fill", "held/6");
const $go2 = /*@__PURE__*/ _const("go", ($scope) => $held($scope, $get($scope)()));
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $go2($scope, $go($scope)));
const $setup__script = _script("__tests__/tags/make.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.held();
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
const $get = ($scope) => () => $scope.go;
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_bind_resume("__tests__/tags/make.marko_0/get go", $get);
_bind_resume("__tests__/tags/make.marko_0/go input_title", $go);
var make_default = /*@__PURE__*/ _template("__tests__/tags/make.marko", $template, " b", $setup, $input);
