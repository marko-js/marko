// template.marko
const $template = "<output id=out></output><button class=call>call</button>";
const $walks = "b b";
const $x = /*@__PURE__*/ _let("x/5");
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $x($scope, function() {
	return "v:" + $scope.input_title;
}()));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	document.getElementById("out").textContent = $scope.x;
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b b", $setup, $input);
