// template.marko
const $template = "<button>fail</button><!><b> </b><!><!>";
const $walks = " b%bD l%c";
const $await_content2__$params = ($scope, x) => _text($scope["#text/0"], x);
const $catch_content2 = _content_resume("__tests__/template.marko_5*content", "<i>server caught</i>");
const $catch_content = _content_resume("__tests__/template.marko_4*content", "<em>caught</em>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<s> </s>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__input_promise = /*@__PURE__*/ _closure_get("input_promise/9", ($scope) => $try_content2__await_promise($scope, $scope._.input_promise), "__tests__/template.marko_3_input_promise#0:6/subscribe");
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content2($scope);
};
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/10", ($scope) => _text($scope["#text/1"], $scope._._.input_label), "__tests__/template.marko_2_input_label#0:7/subscribe", ($scope) => $scope._._);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!></p>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__p = /*@__PURE__*/ _closure_get("p/11", ($scope) => $try_content__await_promise($scope, $scope._.p), "__tests__/template.marko_1_p#0:8/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__p($scope);
	$await_content($scope);
};
const $p__closure = /*@__PURE__*/ _closure($try_content__p);
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#8/fill", "p/8", $p__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content2__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", ($scope) => {
	$p($scope, $scope.input_promise);
	$input_promise__closure($scope);
});
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/3", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, rejectAfter(new Error("client")));
}));
function $setup($scope) {
	$try($scope);
	$try2($scope);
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
