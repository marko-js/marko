// template.marko
const $template = "<button>fail</button><!><b> </b>";
const $walks = " b%bD l";
const $catch_content = _content_resume("__tests__/template.marko_3*content", "<em>caught</em>");
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", ($scope) => _text($scope["#text/1"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:6/subscribe", ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get("p/9", ($scope) => $try_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:7/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__p($scope);
	$await_content($scope);
};
const $p__closure = /*@__PURE__*/ _closure($try_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#7/fill", "p/7", $p__closure);
const $input_promise = $p;
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, rejectAfter(new Error("client")));
}));
function $setup($scope) {
	$try($scope);
	$setup__script($scope);
}
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/2"], $scope.input_label);
	$input_label__closure($scope);
});
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
