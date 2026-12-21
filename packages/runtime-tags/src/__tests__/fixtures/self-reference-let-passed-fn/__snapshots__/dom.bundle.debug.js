// tags/caller.marko
const $template$1 = "<button>call</button>";
const $walks$1 = " b";
const $setup__script = _script("__tests__/tags/caller.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope.input.fn().v);
}));
const $setup$1 = $setup__script;
const $input$1 = /*@__PURE__*/ _const("input");
var caller_default = /*@__PURE__*/ _template("__tests__/tags/caller.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b");
const $a2 = /*@__PURE__*/ _let("a/6", ($scope) => $a_self($scope, $scope.a?.self));
const $b = /*@__PURE__*/ _let("b/5", ($scope) => {
	_text($scope["#text/0"], $scope.b);
	$a2($scope, {
		v: $scope.b,
		self: $a($scope)
	});
});
const $input_x = $b;
const $a_self = /*@__PURE__*/ _const("a_self", ($scope) => $input$1($scope["#childScope/1"], { fn: $scope.a_self }));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
}
const $input = ($scope, input) => $input_x($scope, input.x);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
