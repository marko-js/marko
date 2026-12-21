// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content__a = /*@__PURE__*/ _let("a/5");
const $await_content__b = /*@__PURE__*/ _let("b/4", ($scope) => {
	_text($scope["#text/0"], $scope.b);
	$await_content__a($scope, {
		v: $scope.b,
		self: $a($scope)
	});
});
const $await_content__setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	console.log($scope.a.v, $scope.a.self() === $scope.a);
}));
const $await_content__setup = $await_content__setup__script;
const $await_content__$params = ($scope, x) => $await_content__b($scope, x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p><button>log</button>", "D l ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup = $await_content;
const $input_promise = $await_promise;
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $a = ($scope) => () => $scope.a;
_resumed["__tests__/template.marko/fn/$a#0"] = $a;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
