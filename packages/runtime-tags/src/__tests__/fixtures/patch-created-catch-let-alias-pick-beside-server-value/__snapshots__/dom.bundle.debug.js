// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main>${_w0}</main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/0"], input_error);
const $input_a = ($scope, input_a) => $input_a$1($scope["#childScope/0"], input_a);
const $input_o = ($scope, input_o) => $input_o$1($scope["#childScope/0"], input_o);
const $input = ($scope, input) => {
	$input_error($scope, input.error);
	$input_a($scope, input.a);
	$input_o($scope, input.o);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/pick-panel.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(error) {
	throw error;
}
const $if_content__out = /*@__PURE__*/ _register("__tests__/tags/pick-panel.marko/setup/out#10", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.out)));
const $if_content__setup = $if_content__out;
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick-panel.marko/subscribe/input_error#4", "input_error/9", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $catch_content__out = /*@__PURE__*/ _const("out", $if_content__out);
const $catch_content__m__OR__a = /*@__PURE__*/ _or_setup("__tests__/tags/pick-panel.marko/setup/m+a#7", 7, ($scope) => $catch_content__out($scope, $scope.m + $scope.a));
const $catch_content__m = /*@__PURE__*/ _const("m", $catch_content__m__OR__a);
const $catch_content__k__OR__v = ($scope) => $catch_content__m($scope, $scope.v ? $scope.k : "x");
const $catch_content__obj = _let("obj/2", ($scope) => {
	$catch_content__k($scope, $scope.obj.k);
	$catch_content__v($scope, $scope.obj.v);
	$catch_content__k__OR__v($scope);
});
const $catch_content__input_o = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick-panel.marko/subscribe/input_o#2", "input_o/7", ($scope) => $catch_content__obj($scope, $scope._.input_o), 0, "__tests__/tags/pick-panel.marko/subscribers/input_o#5", 0);
const $catch_content__setup__script = _script("__tests__/tags/pick-panel.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$catch_content__obj($scope, {
		k: "K",
		v: false
	});
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_o($scope);
	$catch_content__input_a($scope);
	$catch_content__on($scope);
	$catch_content__setup__script($scope);
};
const $catch_content__a = /*@__PURE__*/ _const("a", $catch_content__m__OR__a);
const $catch_content__input_a = /*@__PURE__*/ _closure_get_setup("__tests__/tags/pick-panel.marko/subscribe/input_a#3", "input_a/8", ($scope) => $catch_content__a($scope, $scope._.input_a + ""), 0, "__tests__/tags/pick-panel.marko/subscribers/input_a#6", 0);
const $catch_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $catch_content__on = /*@__PURE__*/ _closure_get("on/10", ($scope) => $catch_content__if($scope, $scope._.on ? 0 : 1));
const $catch_content__k = /*@__PURE__*/ _const("k");
const $catch_content__v = /*@__PURE__*/ _const("v");
const $catch_content = _content_resume("__tests__/tags/pick-panel.marko/content#0", "<!><!><button>flip</button>", "b%b ", $catch_content__setup);
const $on = /*@__PURE__*/ _const("on");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$on($scope, true);
	$try($scope);
}
const $input = ($scope, input) => {
	$input_o($scope, input.o);
	$input_a($scope, input.a);
	$input_error($scope, input.error);
};
const $input_o__closure = /*@__PURE__*/ _closure($catch_content__input_o);
const $input_o = /*@__PURE__*/ _const("input_o", $input_o__closure);
const $input_a__closure = /*@__PURE__*/ _closure($catch_content__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error = /*@__PURE__*/ _const("input_error", $input_error__closure);
var pick_panel_default = /*@__PURE__*/ _template("__tests__/tags/pick-panel.marko", $template, "b%c", $setup, $input);
