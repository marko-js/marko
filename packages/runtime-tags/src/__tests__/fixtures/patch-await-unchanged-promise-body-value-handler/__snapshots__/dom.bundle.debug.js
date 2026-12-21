// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const p = Promise.resolve("v");
const $await_content__twice = /*@__PURE__*/ _const("twice");
const $await_content__input_n = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_n#1", "input_n/4", ($scope) => $await_content__twice($scope, $scope._.input_n * 2));
const $await_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log("click", $scope.v, $scope.twice);
}));
const $await_content__setup = ($scope) => {
	$await_content__input_n($scope);
	$await_content__setup__script($scope);
};
const $await_content__v = /*@__PURE__*/ _const("v");
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<button>log</button>", " ", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	$await_content($scope);
	$await_promise($scope, p);
}
const $input = ($scope, input) => $input_n($scope, input.n);
const $input_n__closure = /*@__PURE__*/ _closure($await_content__input_n);
const $input_n = /*@__PURE__*/ _const("input_n", $input_n__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);
