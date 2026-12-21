// template.marko
const $template = "<output id=out></output><button class=call>call</button>";
const $walks = "b b";
const $held = /*@__PURE__*/ _let("held/6");
const $go2 = /*@__PURE__*/ _const("go", ($scope) => $held($scope, (() => $scope.go)()));
const $input_title = /*@__PURE__*/ _const("input_title", ($scope) => $go2($scope, $go($scope)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.held();
}));
const $setup = $setup__script;
const $input = ($scope, input) => $input_title($scope, input.title);
const $go = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.input_title;
};
_resumed["__tests__/template.marko/fn/$go#0"] = $go;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b b", $setup, $input);
