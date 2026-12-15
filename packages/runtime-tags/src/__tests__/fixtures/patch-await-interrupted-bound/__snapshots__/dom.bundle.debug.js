// template.marko
const $template = "<button>edit</button><!><!>";
const $walks = " b%c";
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "waiting");
const $await_content__title__script = _script_patch("__tests__/template.marko_2_title#0:6 ^^title", ($scope) => console.log($scope._._.title()));
const $await_content__title = /*@__PURE__*/ _closure_get("title/9", ($scope) => {
	_text($scope["#text/0"], $scope._._.title());
	$await_content__title__script($scope);
}, "__tests__/template.marko_2_title#0:6/subscribe", ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__title($scope);
	$await_content__n($scope);
};
const $await_content__n = /*@__PURE__*/ _closure_get("n/10", ($scope) => _text($scope["#text/1"], $scope._._.n), "__tests__/template.marko_2_n#0:7/subscribe", ($scope) => $scope._._);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__input_pending = /*@__PURE__*/ _closure_get("input_pending/8", ($scope) => $try_content__await_promise($scope, $scope._.input_pending), "__tests__/template.marko_1_input_pending#0:5/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_pending($scope);
	$await_content($scope);
};
const $title2__closure = /*@__PURE__*/ _closure($await_content__title);
const $title2 = /*@__PURE__*/ _const("title", $title2__closure);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => $title2($scope, $title($scope)));
const $n__closure = /*@__PURE__*/ _closure($await_content__n);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#7/fill", "n/7", $n__closure);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$try($scope);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_pending($scope, input.pending);
};
const $input_pending__closure = /*@__PURE__*/ _closure($try_content__input_pending);
const $input_pending = /*@__PURE__*/ _const("input_pending", $input_pending__closure);
const $title = ($scope) => function() {
	return $scope.input_label;
};
_bind_resume("__tests__/template.marko_0/title input_label", $title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
